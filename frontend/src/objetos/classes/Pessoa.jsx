export default class Pessoa {
  #cpf;
  #nome;
  #idade;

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
