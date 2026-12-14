import Academia from '../objetos/classes/Academia.jsx';
import Aluno from '../objetos/classes/Aluno.jsx';
import Professor from '../objetos/classes/Professor.jsx';

const CHAVE = 'academia:dados';

export const academia = new Academia();

function carregar() {
  try {
    const bruto = localStorage.getItem(CHAVE);
    const {
      ultimoAluno = 0,
      ultimoProfessor = 0,
      alunos = [],
      professores = [],
    } = bruto ? JSON.parse(bruto) : {};

    Aluno.restaurarContador(ultimoAluno);
    Professor.restaurarContador(ultimoProfessor);

    for (const dados of alunos) {
      academia.adicionarAluno(Aluno.fromJSON(dados));
    }
    for(const dados of professores){
        academia.adicionarProfessor(Professor.fromJSON(dados));
    }
  } catch {
    
  }
}

export function salvar() {
  localStorage.setItem(
    CHAVE,
    JSON.stringify({
      ultimoAluno: Aluno.getUltimoNumero(),
      ultimoProfessor: Professor.getUltimoNumero(),
      alunos: academia.listarAlunos(),
      professores: academia.listarProfessores(),
    }),
  );
}

carregar();
