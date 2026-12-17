export default class Treino {
  #cpfAluno;
  #cpfProfessor;
  #numero;
  #exercicios = [];
  #frequencia;

  setCpfAluno(cpfAluno) {
    if (cpfAluno) {
      this.#cpfAluno = String(cpfAluno);
      return true;
    }
    return false;
  }

  getCpfAluno() {
    return this.#cpfAluno;
  }

  setCpfProfessor(cpfProfessor) {
    if (cpfProfessor) {
      this.#cpfProfessor = String(cpfProfessor);
      return true;
    }
    return false;
  }

  getCpfProfessor() {
    return this.#cpfProfessor;
  }

  setNumero(numero) {
    const valor = Number(numero);
    if (Number.isInteger(valor) && valor > 0) {
      this.#numero = valor;
      return true;
    }
    return false;
  }

  getNumero() {
    return this.#numero;
  }

  // O ID é único para a combinação aluno + professor + número do treino.
  getId() {
    if (!this.#cpfAluno || !this.#cpfProfessor || !this.#numero) return '';
    return `${this.#cpfAluno}${this.#cpfProfessor}${this.#numero}`;
  }

  setExercicios(exercicios) {
    if (Array.isArray(exercicios) && exercicios.length > 0) {
      this.#exercicios = exercicios.map((item) => String(item).trim()).filter(Boolean);
      return this.#exercicios.length > 0;
    }
    return false;
  }

  getExercicios() {
    return [...this.#exercicios];
  }

  setFrequencia(frequencia) {
    const valor = Number(frequencia);
    if (Number.isInteger(valor) && valor >= 1 && valor <= 7) {
      this.#frequencia = valor;
      return true;
    }
    return false;
  }

  getFrequencia() {
    return this.#frequencia;
  }

  toJSON() {
    return {
      cpfAluno: this.getCpfAluno(),
      cpfProfessor: this.getCpfProfessor(),
      numero: this.getNumero(),
      id: this.getId(),
      exercicios: this.getExercicios(),
      frequencia: this.getFrequencia(),
    };
  }

  static fromJSON(dados) {
    const treino = new Treino();
    treino.setCpfAluno(dados.cpfAluno);
    treino.setCpfProfessor(dados.cpfProfessor);
    // Compatibilidade com treinos gravados antes da inclusão do número.
    treino.setNumero(dados.numero ?? 1);
    treino.setExercicios(dados.exercicios ?? []);
    treino.setFrequencia(dados.frequencia);
    return treino;
  }
}
