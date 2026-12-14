import Aluno from './Aluno.jsx';
import Professor from './Professor.jsx';

// Guarda os alunos e professores em arrays comuns.
// O CPF é o identificador: não pode haver dois alunos (nem dois professores)
// com o mesmo CPF.
export default class Academia {
  #alunos = [];
  #professores = [];

  // ---------- Alunos ----------

  adicionarAluno(aluno) {
    if (!(aluno instanceof Aluno)) return false;
    if (this.buscarAluno(aluno.getCpf())) return false;

    this.#alunos.push(aluno);
    return true;
  }

  // Devolve o aluno ou undefined, se não existir
  buscarAluno(cpf) {
    return this.#alunos.find((aluno) => aluno.getCpf() === cpf);
  }

  // Remove o aluno e também os treinos dele, para não sobrar treino órfão
  removerAluno(cpf) {
    const indice = this.#alunos.findIndex((aluno) => aluno.getCpf() === cpf);
    if (indice === -1) return false;

    for (const professor of this.#professores) {
      const treinosDoAluno = professor
        .getTreinos()
        .filter((treino) => treino.getCpfAluno() === cpf);
      for (const treino of treinosDoAluno) {
        professor.removerTreino(treino);
      }
    }

    this.#alunos.splice(indice, 1);
    return true;
  }

  // .slice() devolve uma cópia, para ninguém mexer no array interno de fora
  listarAlunos() {
    return this.#alunos.slice();
  }

  // ---------- Professores ----------

  adicionarProfessor(professor) {
    if (!(professor instanceof Professor)) return false;
    if (this.buscarProfessor(professor.getCpf())) return false;

    this.#professores.push(professor);
    return true;
  }

  buscarProfessor(cpf) {
    return this.#professores.find((professor) => professor.getCpf() === cpf);
  }

  removerProfessor(cpf) {
    const indice = this.#professores.findIndex(
      (professor) => professor.getCpf() === cpf,
    );
    if (indice === -1) return false;

    this.#professores.splice(indice, 1);
    return true;
  }

  listarProfessores() {
    return this.#professores.slice();
  }

  // ---------- Treinos ----------

  // Os treinos ficam guardados em cada professor; aqui juntamos os do aluno
  buscarTreinosDoAluno(cpfAluno) {
    return this.#professores.flatMap((professor) =>
      professor.getTreinos().filter((t) => t.getCpfAluno() === cpfAluno),
    );
  }
}
