export default class Treino {
  #cpfAluno;
  #exercicios;
  #frequencia;
  #cpfProfessor;

  setCpfAluno(cpfAluno) {
    if (cpfAluno) {
      this.#cpfAluno = cpfAluno;
      return true;
    }
    return false;
  }

  getCpfAluno() {
    return this.#cpfAluno;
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

  setCpfProfessor(cpfProfessor) {
    if (cpfProfessor) {
      this.#cpfProfessor = cpfProfessor;
      return true;
    }
    return false;
  }

  getCpfProfessor() {
    return this.#cpfProfessor;
  }

  toJSON() {
    return {
      cpfAluno: this.getCpfAluno(),
      exercicios: this.getExercicios(),
      frequencia: this.getFrequencia(),
      cpfProfessor: this.getCpfProfessor(),
    };
  }

  // static: é chamado na classe (Treino.fromJSON(dados)) e devolve um Treino novo
  static fromJSON(dados) {
    const treino = new Treino();
    treino.setCpfAluno(dados.cpfAluno);
    treino.setExercicios(dados.exercicios);
    treino.setFrequencia(dados.frequencia);
    treino.setCpfProfessor(dados.cpfProfessor);
    return treino;
  }
}
