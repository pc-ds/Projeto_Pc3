import Pessoa from './Pessoa.jsx';

export default class Professor extends Pessoa {
  #especialidade;
  #registro;

  constructor(cpf, nome, idade, especialidade, registro) {
    super.setCpf(cpf);
    super.setIdade(idade);
    super.setNome(nome);
    this.setEspecialidade(especialidade);
    this.setRegistro(registro);
  }

  setEspecialidade(especialidade) {
    if (especialidade) {
      this.#especialidade = especialidade;
      return true;
    }
    return false;
  }

  getEspecialidade() {
    return this.#especialidade;
  }

  setRegistro(registro) {
    return this.#registro;
  }

  getRegistro() {
    return this.#registro;
  }
}
