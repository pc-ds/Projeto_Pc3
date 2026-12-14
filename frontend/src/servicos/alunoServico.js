import Aluno from '../objetos/classes/Aluno.jsx';
import { somenteDigitos } from '../utils/cpf.js';
import { academia, salvar } from './academia.js';

// Camada de acesso aos dados de alunos.
//
// A tela só conversa com este arquivo, e ele devolve objetos simples (sem as
// classes). Hoje os dados ficam no localStorage (veja academia.js); quando
// houver um backend, basta trocar o corpo destas funções por chamadas fetch,
// mantendo os mesmos nomes, argumentos e retornos. As funções já são async
// por esse motivo.
//
// O CPF identifica o aluno. Por isso ele não pode ser alterado na edição.

function validar(dados) {
  const cpf = somenteDigitos(dados.cpf);
  const nome = String(dados.nome ?? '').trim();
  const idade = Number(dados.idade);
  const objetivo = String(dados.objetivo ?? '').trim();
  const plano = String(dados.plano ?? '').trim();

  if (cpf.length !== 11) throw new Error('O CPF deve ter 11 dígitos.');
  if (!nome) throw new Error('Informe o nome.');
  if (!Number.isInteger(idade) || idade < 1 || idade > 120) {
    throw new Error('Informe uma idade válida (de 1 a 120).');
  }
  if (!objetivo) throw new Error('Informe o objetivo.');
  if (!plano) throw new Error('Escolha um plano.');

  return { cpf, nome, idade, objetivo, plano };
}

export async function listarAlunos() {
  return academia.listarAlunos().map((aluno) => aluno.toJSON());
}

export async function criarAluno(dados) {
  const { cpf, nome, idade, objetivo, plano } = validar(dados);

  if (academia.buscarAluno(cpf)) {
    throw new Error('Já existe um aluno com esse CPF.');
  }

  const aluno = new Aluno(cpf, nome, idade, objetivo, plano);
  academia.adicionarAluno(aluno);
  salvar();
  return aluno.toJSON();
}

// `cpf` identifica qual aluno será atualizado; o CPF que vier em `dados` é
// ignorado, porque o CPF não muda.
export async function atualizarAluno(cpf, dados) {
  const aluno = academia.buscarAluno(cpf);
  if (!aluno) throw new Error('Aluno não encontrado.');

  const { nome, idade, objetivo, plano } = validar(dados);

  aluno.setNome(nome);
  aluno.setIdade(idade);
  aluno.setObjetivo(objetivo);
  aluno.setPlano(plano);
  salvar();
  return aluno.toJSON();
}

export async function removerAluno(cpf) {
  if (!academia.removerAluno(cpf)) throw new Error('Aluno não encontrado.');
  salvar();
}
