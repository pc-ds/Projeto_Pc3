import Academia from '../objetos/classes/Academia.jsx';
import Aluno from '../objetos/classes/Aluno.jsx';

// Camada de acesso aos dados de alunos.
//
// A tela só conversa com este arquivo, e ele devolve objetos simples (sem as
// classes). Hoje os dados ficam no localStorage; quando houver um backend,
// basta trocar o corpo destas funções por chamadas fetch, mantendo os mesmos
// nomes, argumentos e retornos. As funções já são async por esse motivo.

const CHAVE = 'academia:alunos';
const academia = new Academia();

carregar();

function carregar() {
  try {
    const bruto = localStorage.getItem(CHAVE);
    const { ultimoNumero = 0, alunos = [] } = bruto ? JSON.parse(bruto) : {};

    Aluno.restaurarContador(ultimoNumero);
    for (const dados of alunos) {
      academia.adicionarAluno(Aluno.fromJSON(dados));
    }
  } catch {
    // Dados ilegíveis ou corrompidos: começa com a lista vazia
  }
}

function salvar() {
  localStorage.setItem(
    CHAVE,
    JSON.stringify({
      // Guardamos o contador para não reaproveitar ids de alunos excluídos
      ultimoNumero: Aluno.getUltimoNumero(),
      alunos: academia.listarAlunos(),
    }),
  );
}

function validar(dados) {
  const cpf = String(dados.cpf ?? '').replace(/\D/g, '');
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

  if (academia.buscarAlunoPorCpf(cpf)) {
    throw new Error('Já existe um aluno com esse CPF.');
  }

  const aluno = new Aluno(cpf, nome, idade, objetivo, plano);
  academia.adicionarAluno(aluno);
  salvar();
  return aluno.toJSON();
}

export async function atualizarAluno(id, dados) {
  const aluno = academia.buscarAluno(id);
  if (!aluno) throw new Error('Aluno não encontrado.');

  const { cpf, nome, idade, objetivo, plano } = validar(dados);

  const outro = academia.buscarAlunoPorCpf(cpf);
  if (outro && outro !== aluno) {
    throw new Error('Já existe outro aluno com esse CPF.');
  }

  aluno.setCpf(cpf);
  aluno.setNome(nome);
  aluno.setIdade(idade);
  aluno.setObjetivo(objetivo);
  aluno.setPlano(plano);
  salvar();
  return aluno.toJSON();
}

export async function removerAluno(id) {
  if (!academia.removerAluno(id)) throw new Error('Aluno não encontrado.');
  salvar();
}
