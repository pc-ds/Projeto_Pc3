import Academia from '../objetos/classes/Academia.jsx';
import Aluno from '../objetos/classes/Aluno.jsx';
import Professor from '../objetos/classes/Professor.jsx';


const CHAVE = 'academia:dados';

export const academia = new Academia();

function carregar() {
  try {
    const bruto = localStorage.getItem(CHAVE);
    const { alunos = [], professores = [] } = bruto ? JSON.parse(bruto) : {};

    for (const dados of alunos) {
      academia.adicionarAluno(Aluno.fromJSON(dados));
    }
    for (const dados of professores) {
      academia.adicionarProfessor(Professor.fromJSON(dados));
    }
  } catch (erro) {
    console.error('Não foi possível carregar os dados salvos:', erro);
  }
}

export function salvar() {
  localStorage.setItem(
    CHAVE,
    JSON.stringify({
      alunos: academia.listarAlunos(),
      professores: academia.listarProfessores(),
    }),
  );
}

carregar();
