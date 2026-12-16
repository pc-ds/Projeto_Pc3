import Treino from '../objetos/classes/Treino.jsx';
import { somenteDigitos } from '../utils/cpf.js';
import { academia, salvar } from './academia.js';

// Camada de acesso aos dados de treinos. Segue o mesmo molde dos outros
// serviços: a tela manda dados simples, recebe objetos simples, e qualquer
// problema vira um erro com mensagem em português.
//
// Os treinos ficam dentro do aluno. Cada aluno tem no máximo um treino por
// professor, então o par (CPF do aluno, CPF do professor) identifica o treino.
// Não há "atualizar": para mudar um treino, exclua e crie de novo.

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
  if (academia.buscarTreino(cpfAluno, cpfProfessor)) {
    throw new Error(
      'Este aluno já tem um treino com este professor. Exclua o treino atual para criar outro.',
    );
  }

  const treino = new Treino();
  treino.setCpfAluno(cpfAluno);
  treino.setCpfProfessor(cpfProfessor);
  treino.setExercicios(exercicios);
  treino.setFrequencia(frequencia);

  if (!academia.adicionarTreino(treino)) {
    throw new Error('Não foi possível adicionar o treino.');
  }
  salvar();
  return paraTela(treino);
}

export async function removerTreino(cpfAluno, cpfProfessor) {
  const removido = academia.removerTreino(
    somenteDigitos(cpfAluno),
    somenteDigitos(cpfProfessor),
  );
  if (!removido) throw new Error('Treino não encontrado.');
  salvar();
}
