import Aluno from './Aluno.jsx';
import Professor from './Professor.jsx';

export default class Academia {
  // Chave: id da pessoa (ex.: "2-001"); valor: o objeto Aluno/Professor
  #alunos = new Map();
  #professores = new Map();

  // ---------- Alunos ----------

  adicionarAluno(aluno) {
    if (!(aluno instanceof Aluno)) return false;
    if (this.#alunos.has(aluno.getId())) return false;
    if (this.buscarAlunoPorCpf(aluno.getCpf())) return false;

    this.#alunos.set(aluno.getId(), aluno);
    return true;
  }

  buscarAluno(id) {
    return this.#alunos.get(id);
  }

  buscarAlunoPorCpf(cpf) {
    return [...this.#alunos.values()].find((a) => a.getCpf() === cpf);
  }

  // Remove o aluno e também os treinos dele, para não sobrar treino órfão
  removerAluno(id) {
    if (!this.#alunos.has(id)) return false;

    for (const professor of this.#professores.values()) {
      const treinosDoAluno = professor
        .getTreinos()
        .filter((treino) => treino.getIdAluno() === id);
      for (const treino of treinosDoAluno) {
        professor.removerTreino(treino);
      }
    }
    return this.#alunos.delete(id);
  }

  listarAlunos() {
    return [...this.#alunos.values()];
  }

  // ---------- Professores ----------

  adicionarProfessor(professor) {
    if (!(professor instanceof Professor)) return false;
    if (this.#professores.has(professor.getId())) return false;
    if (this.buscarProfessorPorCpf(professor.getCpf())) return false;

    this.#professores.set(professor.getId(), professor);
    return true;
  }

  buscarProfessor(id) {
    return this.#professores.get(id);
  }

  buscarProfessorPorCpf(cpf) {
    return [...this.#professores.values()].find((p) => p.getCpf() === cpf);
  }

  removerProfessor(id) {
    return this.#professores.delete(id);
  }

  listarProfessores() {
    return [...this.#professores.values()];
  }

  // ---------- Treinos ----------

  // Os treinos ficam guardados em cada professor; aqui juntamos os do aluno
  buscarTreinosDoAluno(idAluno) {
    return this.listarProfessores().flatMap((professor) =>
      professor.getTreinos().filter((t) => t.getIdAluno() === idAluno),
    );
  }
}
