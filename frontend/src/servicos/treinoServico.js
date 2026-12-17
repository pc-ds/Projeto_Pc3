import Treino from '../objetos/classes/Treino.jsx';
import { somenteDigitos } from '../utils/cpf.js';
import { academia, salvar } from './academia.js';

// Converte o Treino em objeto simples e acrescenta os nomes, para a tela
// mostrar "Ana" em vez de só um CPF
function paraTela(treino) {
  const dados = treino.toJSON();
  const aluno = academia.buscarAluno(dados.cpfAluno);
  const professor = academia.buscarProfessor(dados.cpfProfessor);
  dados.nomeAluno = aluno ? aluno.getNome() : '';
  dados.nomeProfessor = professor ? professor.getNome() : '';
  return dados;
}

// Aceita o texto do formulário (um exercício por linha) ou uma lista pronta.
// Tira os espaços de cada item e descarta as linhas vazias.
function separarExercicios(exercicios) {
  const itens = Array.isArray(exercicios)
    ? exercicios
    : String(exercicios ?? '').split('\n');

  return itens.map((item) => String(item).trim()).filter((item) => item !== '');
}

// Frequência = vezes por semana: número inteiro de 1 a 7
function validarFrequencia(frequencia) {
  const numero = Number(frequencia);
  if (!Number.isInteger(numero) || numero < 1 || numero > 7) {
    throw new Error('Informe a frequência em vezes por semana (de 1 a 7).');
  }
  return numero;
}

export async function listarTreinosDoAluno(cpfAluno) {
  const cpf = somenteDigitos(cpfAluno);
  if (!academia.buscarAluno(cpf)) throw new Error('Aluno não encontrado.');

  return academia.buscarTreinosDoAluno(cpf).map(paraTela);
}

export async function listarTreinosDoProfessor(cpfProfessor) {
  const cpf = somenteDigitos(cpfProfessor);
  if (!academia.buscarProfessor(cpf)) throw new Error('Professor não encontrado.');

  return academia.buscarTreinosDoProfessor(cpf).map((par) => paraTela(par.treino));
}

// dados: { cpfAluno, cpfProfessor, exercicios, frequencia }
export async function criarTreino(dados) {
  const cpfAluno = somenteDigitos(dados.cpfAluno);
  const cpfProfessor = somenteDigitos(dados.cpfProfessor);
  const exercicios = separarExercicios(dados.exercicios);
  const frequencia = validarFrequencia(dados.frequencia);

  if (!academia.buscarAluno(cpfAluno)) throw new Error('Aluno não encontrado.');
  if (!academia.buscarProfessor(cpfProfessor)) {
    throw new Error('Professor não encontrado.');
  }
  if (exercicios.length === 0) throw new Error('Informe pelo menos um exercício.');

  const treino = new Treino();
  treino.setCpfAluno(cpfAluno);
  treino.setCpfProfessor(cpfProfessor);
  treino.setNumero(academia.proximoNumeroDoTreino(cpfAluno, cpfProfessor));
  treino.setExercicios(exercicios);
  treino.setFrequencia(frequencia);

  if (!academia.adicionarTreino(treino)) {
    throw new Error('Não foi possível adicionar o treino.');
  }
  salvar();
  return paraTela(treino);
}

// `idTreino` é o campo `id` que a lista devolve
export async function removerTreino(idTreino) {
  if (!academia.removerTreino(somenteDigitos(idTreino))) {
    throw new Error('Treino não encontrado.');
  }
  salvar();
}