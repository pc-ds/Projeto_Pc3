import Academia from '../objetos/classes/Academia.jsx';
import Aluno from '../objetos/classes/Aluno.jsx';
import Professor from '../objetos/classes/Professor.jsx';

// A única Academia do app. Um arquivo JavaScript é executado uma só vez, na
// primeira importação, então alunoServico e professorServico enxergam a
// mesma instância.
//
// Tudo é guardado no localStorage, sob esta chave.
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
    // Dados corrompidos: o app começa vazio, mas o motivo fica no console
    console.error('Não foi possível carregar os dados salvos:', erro);
  }
}

// Os serviços chamam esta função depois de cada criação, edição ou exclusão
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
