import express from 'express';
import cors from 'cors';
import { db } from './database.js';
import AlunoDAO from './dao/AlunoDAO.js';
import ProfessorDAO from './dao/ProfessorDAO.js';
import TreinoDAO from './dao/TreinoDAO.js';

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const alunoDAO = new AlunoDAO(db);
const professorDAO = new ProfessorDAO(db);
const treinoDAO = new TreinoDAO(db);

app.use(cors());
app.use(express.json());

const digits = (value) => String(value ?? '').replace(/\D/g, '');
const fail = (res, status, message) => res.status(status).json({ erro: message });

function validatePerson(body = {}, type, includeCpf = true) {
  const cpf = digits(body.cpf);
  const nome = String(body.nome ?? '').trim();
  const idade = Number(body.idade);
  const extraName = type === 'aluno' ? 'objetivo' : 'especialidade';
  const extra2Name = type === 'aluno' ? 'plano' : 'registro';
  const extra = String(body[extraName] ?? '').trim();
  const extra2 = String(body[extra2Name] ?? '').trim();
  if (includeCpf && cpf.length !== 11) return { error: 'O CPF deve ter 11 dígitos.' };
  if (!nome) return { error: 'Informe o nome.' };
  if (!Number.isInteger(idade) || idade < 1 || idade > 120) return { error: 'Informe uma idade válida (de 1 a 120).' };
  if (!extra) return { error: type === 'aluno' ? 'Informe o objetivo.' : 'Informe a especialidade.' };
  if (!extra2) return { error: type === 'aluno' ? 'Informe o plano.' : 'Informe o registro profissional.' };
  return { value: { ...(includeCpf ? { cpf } : {}), nome, idade, [extraName]: extra, [extra2Name]: extra2 } };
}

function validateTraining(body = {}) {
  const cpfAluno = digits(body.cpfAluno);
  const cpfProfessor = digits(body.cpfProfessor);
  const itens = Array.isArray(body.exercicios) ? body.exercicios : String(body.exercicios ?? '').split('\n');
  const exercicios = itens.map((item) => String(item).trim()).filter(Boolean);
  const frequencia = Number(body.frequencia);
  if (cpfAluno.length !== 11 || cpfProfessor.length !== 11) return { error: 'Informe os CPFs válidos do aluno e do professor.' };
  if (!exercicios.length) return { error: 'Informe pelo menos um exercício.' };
  if (!Number.isInteger(frequencia) || frequencia < 1 || frequencia > 7) return { error: 'A frequência deve ser de 1 a 7 vezes por semana.' };
  return { value: { cpfAluno, cpfProfessor, exercicios, frequencia } };
}

// As rotas recebem os dados e chamam os DAOs para acessar o SQLite.
app.get('/api/alunos', (_req, res) => res.json(alunoDAO.listar()));
app.get('/api/alunos/:cpf', (req, res) => {
  const aluno = alunoDAO.buscarPorCpf(digits(req.params.cpf));
  return aluno ? res.json(aluno) : fail(res, 404, 'Aluno não encontrado.');
});
app.post('/api/alunos', (req, res) => {
  const { value, error } = validatePerson(req.body, 'aluno');
  if (error) return fail(res, 400, error);
  return res.status(201).json(alunoDAO.salvar(value));
});
app.put('/api/alunos/:cpf', (req, res) => {
  const { value, error } = validatePerson(req.body, 'aluno', false);
  if (error) return fail(res, 400, error);
  const aluno = alunoDAO.atualizar(digits(req.params.cpf), value);
  return aluno ? res.json(aluno) : fail(res, 404, 'Aluno não encontrado.');
});
app.delete('/api/alunos/:cpf', (req, res) => {
  return alunoDAO.remover(digits(req.params.cpf)) ? res.sendStatus(204) : fail(res, 404, 'Aluno não encontrado.');
});

app.get('/api/professores', (_req, res) => res.json(professorDAO.listar()));
app.get('/api/professores/:cpf', (req, res) => {
  const professor = professorDAO.buscarPorCpf(digits(req.params.cpf));
  return professor ? res.json(professor) : fail(res, 404, 'Professor não encontrado.');
});
app.post('/api/professores', (req, res) => {
  const { value, error } = validatePerson(req.body, 'professor');
  if (error) return fail(res, 400, error);
  return res.status(201).json(professorDAO.salvar(value));
});
app.put('/api/professores/:cpf', (req, res) => {
  const { value, error } = validatePerson(req.body, 'professor', false);
  if (error) return fail(res, 400, error);
  const professor = professorDAO.atualizar(digits(req.params.cpf), value);
  return professor ? res.json(professor) : fail(res, 404, 'Professor não encontrado.');
});
app.delete('/api/professores/:cpf', (req, res) => {
  return professorDAO.remover(digits(req.params.cpf)) ? res.sendStatus(204) : fail(res, 404, 'Professor não encontrado.');
});

app.get('/api/treinos', (_req, res) => res.json(treinoDAO.listar()));
app.get('/api/treinos/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id < 1) return fail(res, 400, 'ID de treino inválido.');
  const treino = treinoDAO.buscarPorId(id);
  return treino ? res.json(treino) : fail(res, 404, 'Treino não encontrado.');
});
app.post('/api/treinos', (req, res) => {
  const { value, error } = validateTraining(req.body);
  if (error) return fail(res, 400, error);
  return res.status(201).json(treinoDAO.salvar(value));
});
app.put('/api/treinos/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id < 1) return fail(res, 400, 'ID de treino inválido.');
  const { value, error } = validateTraining(req.body);
  if (error) return fail(res, 400, error);
  const treino = treinoDAO.atualizar(id, value);
  return treino ? res.json(treino) : fail(res, 404, 'Treino não encontrado.');
});
app.delete('/api/treinos/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id < 1) return fail(res, 400, 'ID de treino inválido.');
  return treinoDAO.remover(id) ? res.sendStatus(204) : fail(res, 404, 'Treino não encontrado.');
});

app.get('/api/relatorios/treinos-por-professor', (_req, res) => res.json(treinoDAO.relatorioPorProfessor()));
app.use((_req, res) => fail(res, 404, 'Rota não encontrada.'));

app.use((err, req, res, _next) => {
  if (err.type === 'entity.parse.failed') return fail(res, 400, 'JSON inválido.');
  if (err.message.includes('UNIQUE constraint failed')) return fail(res, 409, 'Já existe um registro com esse CPF.');
  if (err.message.includes('FOREIGN KEY constraint failed')) {
    return fail(res, 409, req.method === 'DELETE' && req.path.startsWith('/api/professores/')
      ? 'Não é possível excluir o professor enquanto houver treinos vinculados.'
      : 'Aluno ou professor não encontrado.');
  }
  console.error(err);
  return fail(res, 500, 'Erro interno ao acessar o banco de dados.');
});

if (!process.env.VERCEL) app.listen(PORT, () => console.log(`API da academia rodando em http://localhost:${PORT}`));
export default app;
