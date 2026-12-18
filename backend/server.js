import express from 'express';
import cors from 'cors';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';

const app = express();
const db = new DatabaseSync(
  process.env.VERCEL ? '/tmp/academia.db' : fileURLToPath(new URL('./academia.db', import.meta.url))
);
const PORT = Number(process.env.PORT) || 3000;

db.exec(`
  PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS alunos (
    cpf TEXT PRIMARY KEY, nome TEXT NOT NULL,
    idade INTEGER NOT NULL CHECK (idade BETWEEN 1 AND 120),
    objetivo TEXT NOT NULL, plano TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS professores (
    cpf TEXT PRIMARY KEY, nome TEXT NOT NULL,
    idade INTEGER NOT NULL CHECK (idade BETWEEN 1 AND 120),
    especialidade TEXT NOT NULL, registro TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS treinos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cpfAluno TEXT NOT NULL REFERENCES alunos(cpf) ON DELETE CASCADE,
    cpfProfessor TEXT NOT NULL REFERENCES professores(cpf) ON DELETE RESTRICT,
    exercicios TEXT NOT NULL,
    frequencia INTEGER NOT NULL CHECK (frequencia BETWEEN 1 AND 7)
  );
`);

app.use(cors());
app.use(express.json());

const digits = (value) => String(value ?? '').replace(/\D/g, '');
const fail = (res, status, message) => res.status(status).json({ erro: message });

function validatePerson(body, type, includeCpf = true) {
  const cpf = digits(body.cpf);
  const nome = String(body.nome ?? '').trim();
  const idade = Number(body.idade);
  const extraName = type === 'aluno' ? 'objetivo' : 'especialidade';
  const extra = String(body[extraName] ?? '').trim();
  const extra2 = type === 'aluno' ? String(body.plano ?? '').trim() : String(body.registro ?? '').trim();
  const extra2Name = type === 'aluno' ? 'plano' : 'registro';
  if (includeCpf && cpf.length !== 11) return { error: 'O CPF deve ter 11 dígitos.' };
  if (!nome) return { error: 'Informe o nome.' };
  if (!Number.isInteger(idade) || idade < 1 || idade > 120) return { error: 'Informe uma idade válida (de 1 a 120).' };
  if (!extra) return { error: type === 'aluno' ? 'Informe o objetivo.' : 'Informe a especialidade.' };
  if (!extra2) return { error: type === 'aluno' ? 'Informe o plano.' : 'Informe o registro profissional.' };
  return { value: { ...(includeCpf ? { cpf } : {}), nome, idade, [extraName]: extra, [extra2Name]: extra2 } };
}

function dbError(res, err) {
  if (err.message.includes('UNIQUE constraint failed')) {
    return fail(res, 409, 'Já existe um registro com esse CPF.');
  }
  if (err.message.includes('FOREIGN KEY constraint failed')) {
    return fail(res, 409, 'Não é possível excluir o professor enquanto houver treinos vinculados.');
  }
  console.error(err);
  return fail(res, 500, 'Erro interno ao acessar o banco de dados.');
}

// Alunos
app.get('/api/alunos', (_req, res) => res.json(db.prepare('SELECT * FROM alunos ORDER BY nome').all()));
app.get('/api/alunos/:cpf', (req, res) => {
  const aluno = db.prepare('SELECT * FROM alunos WHERE cpf = ?').get(digits(req.params.cpf));
  return aluno ? res.json(aluno) : fail(res, 404, 'Aluno não encontrado.');
});
app.post('/api/alunos', (req, res) => {
  const { value, error } = validatePerson(req.body, 'aluno');
  if (error) return fail(res, 400, error);
  try {
    db.prepare('INSERT INTO alunos (cpf,nome,idade,objetivo,plano) VALUES (?,?,?,?,?)')
      .run(value.cpf, value.nome, value.idade, value.objetivo, value.plano);
    return res.status(201).json(db.prepare('SELECT * FROM alunos WHERE cpf = ?').get(value.cpf));
  } catch (err) { return dbError(res, err); }
});
app.put('/api/alunos/:cpf', (req, res) => {
  const cpf = digits(req.params.cpf);
  const { value, error } = validatePerson(req.body, 'aluno', false);
  if (error) return fail(res, 400, error);
  const result = db.prepare('UPDATE alunos SET nome=?,idade=?,objetivo=?,plano=? WHERE cpf=?')
    .run(value.nome, value.idade, value.objetivo, value.plano, cpf);
  return result.changes ? res.json(db.prepare('SELECT * FROM alunos WHERE cpf=?').get(cpf)) : fail(res, 404, 'Aluno não encontrado.');
});
app.delete('/api/alunos/:cpf', (req, res) => {
  const result = db.prepare('DELETE FROM alunos WHERE cpf=?').run(digits(req.params.cpf));
  return result.changes ? res.sendStatus(204) : fail(res, 404, 'Aluno não encontrado.');
});

// Professores
app.get('/api/professores', (_req, res) => res.json(db.prepare('SELECT * FROM professores ORDER BY nome').all()));
app.get('/api/professores/:cpf', (req, res) => {
  const professor = db.prepare('SELECT * FROM professores WHERE cpf=?').get(digits(req.params.cpf));
  return professor ? res.json(professor) : fail(res, 404, 'Professor não encontrado.');
});
app.post('/api/professores', (req, res) => {
  const { value, error } = validatePerson(req.body, 'professor');
  if (error) return fail(res, 400, error);
  try {
    db.prepare('INSERT INTO professores (cpf,nome,idade,especialidade,registro) VALUES (?,?,?,?,?)')
      .run(value.cpf, value.nome, value.idade, value.especialidade, value.registro);
    return res.status(201).json(db.prepare('SELECT * FROM professores WHERE cpf=?').get(value.cpf));
  } catch (err) { return dbError(res, err); }
});
app.put('/api/professores/:cpf', (req, res) => {
  const cpf = digits(req.params.cpf);
  const { value, error } = validatePerson(req.body, 'professor', false);
  if (error) return fail(res, 400, error);
  const result = db.prepare('UPDATE professores SET nome=?,idade=?,especialidade=?,registro=? WHERE cpf=?')
    .run(value.nome, value.idade, value.especialidade, value.registro, cpf);
  return result.changes ? res.json(db.prepare('SELECT * FROM professores WHERE cpf=?').get(cpf)) : fail(res, 404, 'Professor não encontrado.');
});
app.delete('/api/professores/:cpf', (req, res) => {
  try {
    const result = db.prepare('DELETE FROM professores WHERE cpf=?').run(digits(req.params.cpf));
    return result.changes ? res.sendStatus(204) : fail(res, 404, 'Professor não encontrado.');
  } catch (err) { return dbError(res, err); }
});

function getTreinos(where = '', value) {
  const sql = `SELECT t.id,t.cpfAluno,a.nome AS nomeAluno,t.cpfProfessor,
    p.nome AS nomeProfessor,t.exercicios,t.frequencia
    FROM treinos t JOIN alunos a ON a.cpf=t.cpfAluno
    JOIN professores p ON p.cpf=t.cpfProfessor ${where} ORDER BY t.id`;
  const rows = value === undefined ? db.prepare(sql).all() : db.prepare(sql).all(value);
  return rows.map((row) => ({ ...row, exercicios: JSON.parse(row.exercicios) }));
}

function validateTraining(body) {
  const cpfAluno = digits(body.cpfAluno);
  const cpfProfessor = digits(body.cpfProfessor);
  const exercicios = Array.isArray(body.exercicios) ? body.exercicios : String(body.exercicios ?? '').split('\n');
  const lista = exercicios.map((item) => String(item).trim()).filter(Boolean);
  const frequencia = Number(body.frequencia);
  if (cpfAluno.length !== 11 || cpfProfessor.length !== 11) return { error: 'Informe os CPFs válidos do aluno e do professor.' };
  if (!lista.length) return { error: 'Informe pelo menos um exercício.' };
  if (!Number.isInteger(frequencia) || frequencia < 1 || frequencia > 7) return { error: 'A frequência deve ser de 1 a 7 vezes por semana.' };
  return { value: { cpfAluno, cpfProfessor, exercicios: JSON.stringify(lista), frequencia } };
}

// Treinos
app.get('/api/treinos', (_req, res) => res.json(getTreinos()));
app.get('/api/treinos/:id', (req, res) => {
  const treino = getTreinos('WHERE t.id=?', Number(req.params.id))[0];
  return treino ? res.json(treino) : fail(res, 404, 'Treino não encontrado.');
});
app.post('/api/treinos', (req, res) => {
  const { value, error } = validateTraining(req.body);
  if (error) return fail(res, 400, error);
  try {
    const result = db.prepare('INSERT INTO treinos (cpfAluno,cpfProfessor,exercicios,frequencia) VALUES (?,?,?,?)')
      .run(value.cpfAluno, value.cpfProfessor, value.exercicios, value.frequencia);
    return res.status(201).json(getTreinos('WHERE t.id=?', result.lastInsertRowid)[0]);
  } catch (err) { return dbError(res, err); }
});
app.put('/api/treinos/:id', (req, res) => {
  const id = Number(req.params.id);
  const { value, error } = validateTraining(req.body);
  if (!Number.isInteger(id) || id < 1) return fail(res, 400, 'ID de treino inválido.');
  if (error) return fail(res, 400, error);
  try {
    const result = db.prepare('UPDATE treinos SET cpfAluno=?,cpfProfessor=?,exercicios=?,frequencia=? WHERE id=?')
      .run(value.cpfAluno, value.cpfProfessor, value.exercicios, value.frequencia, id);
    return result.changes ? res.json(getTreinos('WHERE t.id=?', id)[0]) : fail(res, 404, 'Treino não encontrado.');
  } catch (err) { return dbError(res, err); }
});
app.delete('/api/treinos/:id', (req, res) => {
  const result = db.prepare('DELETE FROM treinos WHERE id=?').run(Number(req.params.id));
  return result.changes ? res.sendStatus(204) : fail(res, 404, 'Treino não encontrado.');
});

// Relatório: lista os treinos agrupados pelo professor.
app.get('/api/relatorios/treinos-por-professor', (_req, res) => {
  const grupos = new Map();
  for (const treino of getTreinos()) {
    if (!grupos.has(treino.cpfProfessor)) grupos.set(treino.cpfProfessor, {
      cpfProfessor: treino.cpfProfessor,
      nomeProfessor: treino.nomeProfessor,
      quantidadeTreinos: 0,
      treinos: [],
    });
    const grupo = grupos.get(treino.cpfProfessor);
    grupo.quantidadeTreinos += 1;
    grupo.treinos.push(treino);
  }
  return res.json([...grupos.values()]);
});

app.use((_req, res) => fail(res, 404, 'Rota não encontrada.'));
if (!process.env.VERCEL) app.listen(PORT, () => console.log(`API da academia rodando em http://localhost:${PORT}`));
export default app;
