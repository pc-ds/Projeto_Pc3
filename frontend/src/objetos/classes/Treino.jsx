export default class Treino {
  #cpfAluno;
  #exercicios = [];
  #frequencia;
  #cpfProfessor;
  #numero;

  setCpfAluno(cpfAluno) {
    if (cpfAluno) { this.#cpfAluno = cpfAluno; return true; }
    return false;
  }
  getCpfAluno() { return this.#cpfAluno; }

  setExercicios(exercicios) {
    if (Array.isArray(exercicios) && exercicios.length > 0) {
      this.#exercicios = exercicios.map((item) => String(item).trim()).filter(Boolean);
      return this.#exercicios.length > 0;
    }
    return false;
  }
  getExercicios() { return [...this.#exercicios]; }

  setFrequencia(frequencia) {
    const numero = Number(frequencia);
    if (Number.isInteger(numero) && numero >= 1 && numero <= 7) {
      this.#frequencia = numero;
      return true;
    }
    return false;
  }
  getFrequencia() { return this.#frequencia; }

  setCpfProfessor(cpfProfessor) {
    if (cpfProfessor) { this.#cpfProfessor = cpfProfessor; return true; }
    return false;
  }
  getCpfProfessor() { return this.#cpfProfessor; }

  setNumero(numero) {
    const valor = Number(numero);
    if (Number.isInteger(valor) && valor > 0) { this.#numero = valor; return true; }
    return false;
  }
  getNumero() { return this.#numero; }

  // Identificador determinístico: os dois CPFs (11 dígitos cada) + número.
  getId() {
    if (!this.#cpfAluno || !this.#cpfProfessor || !this.#numero) return undefined;
    return `${this.#cpfAluno}${this.#cpfProfessor}${this.#numero}`;
  }

  toJSON() {
    return {
      id: this.getId(),
      numero: this.getNumero(),
      cpfAluno: this.getCpfAluno(),
      exercicios: this.getExercicios(),
      frequencia: this.getFrequencia(),
      cpfProfessor: this.getCpfProfessor(),
    };
  }

  static fromJSON(dados) {
    const treino = new Treino();
    treino.setCpfAluno(dados.cpfAluno);
    treino.setCpfProfessor(dados.cpfProfessor);
    treino.setNumero(dados.numero ?? dados.id?.slice(22));
    treino.setExercicios(dados.exercicios ?? []);
    treino.setFrequencia(dados.frequencia);
    return treino;
  }
}
