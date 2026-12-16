import Professor from '../objetos/classes/Professor.jsx';
import { somenteDigitos } from '../utils/cpf.js';
import { academia, salvar } from './academia.js';

function validar(dados) {
  const cpf = somenteDigitos(dados.cpf);
  const nome = String(dados.nome ?? '').trim();
  const idade = Number(dados.idade);
  const especialidade = String(dados.especialidade ?? '').trim();
  const registro = String(dados.registro ?? '').trim();

  if (cpf.length !== 11) throw new Error('O CPF deve ter 11 dígitos.');
  if (!nome) throw new Error('Informe o nome.');
  if (!Number.isInteger(idade) || idade < 1 || idade > 120) {
    throw new Error('Informe uma idade válida (de 1 a 120).');
  }
  if (!especialidade) throw new Error('Informe a especialidade.');
  if (!registro) throw new Error('Informe o registro.');

  return { cpf, nome, idade, especialidade, registro };
}

export async function listarProfessores() {
  return academia.listarProfessores().map((professor) => professor.toJSON());
}

export async function criarProfessor(dados) {
  const { cpf, nome, idade, especialidade, registro } = validar(dados);

  if (academia.buscarProfessor(cpf)) {
    throw new Error('Já existe um professor com esse CPF.');
  }

  const professor = new Professor(cpf, nome, idade, especialidade, registro);
  academia.adicionarProfessor(professor);
  salvar();
  return professor.toJSON();
}

export async function atualizarProfessor(cpf, dados) {
  const professor = academia.buscarProfessor(cpf);
  if (!professor) throw new Error('Professor não encontrado.');

  const { nome, idade, especialidade, registro } = validar(dados);

  professor.setNome(nome);
  professor.setIdade(idade);
  professor.setEspecialidade(especialidade);
  professor.setRegistro(registro);
  salvar();
  return professor.toJSON();
}

export async function removerProfessor(cpf) {
  if (!academia.buscarProfessor(cpf)) {
    throw new Error('Professor não encontrado.');
  }
  // Os treinos ficam dentro dos alunos: sem esta checagem, eles ficariam
  // apontando para um professor que não existe mais
  if (academia.buscarTreinosDoProfessor(cpf).length > 0) {
    throw new Error(
      'Este professor ainda tem treinos. Exclua os treinos dele antes de excluí-lo.',
    );
  }

  academia.removerProfessor(cpf);
  salvar();
}
