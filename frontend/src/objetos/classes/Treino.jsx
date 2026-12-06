export default class Treino {
  #idAluno;
  #exercicios;
  #frequencia;
  #idProfessor;

  setIdAluno(idAluno) {
    if (idAluno) {
      this.#idAluno = idAluno;
      return true;
    }
    return false;
  }

  getIdAluno() {
    return this.#idAluno;
  }

  setExercicios(exercicios) {
    if (Array.isArray(exercicios) && exercicios.length > 0) {
      this.#exercicios = exercicios;
      return true;
    }
    return false;
  }

  getExercicios() {
    return this.#exercicios;
  }

  setFrequencia(frequencia) {
    if (frequencia) {
      this.#frequencia = frequencia;
      return true;
    }
    return false;
  }

  getFrequencia() {
    return this.#frequencia;
  }

  setIdProfessor(idProfessor) {
    if (idProfessor) {
      this.#idProfessor = idProfessor;
      return true;
    }
    return false;
  }

  getIdProfessor() {
    return this.#idProfessor;
  }
}
