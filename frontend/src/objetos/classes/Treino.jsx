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

  toJSON(){
    return {
      cpfAluno: this.#cpfAluno,
      exercicios: this.#exercicios,
      frequencia: this.#frequencia,
      cpfProfessor: this.#cpfProfessor
    };
  }

  fromJSON(json){
    this.#cpfAluno = json.cpfAluno;
    this.#exercicios = json.exercicios;
    this.#frequencia = json.frequencia;
    this.#cpfProfessor = json.cpfProfessor;
  }
}
