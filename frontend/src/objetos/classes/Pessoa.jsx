export default class Pessoa {
  #id;
  #cpf;
  #nome;
  #idade;

  // Formato y-xxx: y = 1 (professor) ou 2 (aluno); xxx = três dígitos de 0 a 9
  setId(id) {
    if (typeof id === 'string' && /^[12]-\d{3}$/.test(id)) {
      this.#id = id;
      return true;
    }
    return false;
  }

  getId() {
    return this.#id;
  }

  setNome(nome) {
    if (nome) {
      this.#nome = nome;
      return true;
    }
    return false;
  }

  getNome() {
    return this.#nome;
  }

  setCpf(cpf) {
    if (cpf) {
      this.#cpf = cpf;
      return true;
    }
    return false;
  }

  getCpf() {
    return this.#cpf;
  }

  setIdade(idade) {
    if (idade) {
      this.#idade = idade;
      return true;
    }
    return false;
  }

  getIdade() {
    return this.#idade;
  }
}
