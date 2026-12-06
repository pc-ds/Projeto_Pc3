import Pessoa from './Pessoa.jsx';

export default class Aluno extends Pessoa {
  #objetivo;
  #plano;

  constructor(cpf, nome, idade, objetivo, plano) {
    super.setCpf(cpf);
    super.setIdade(idade);
    super.setNome(nome);
    this.setObjetivo(objetivo);
    this.setPlano(plano);
  }

  setObjetivo(objetivo) {
    if (objetivo) {
      this.#objetivo = objetivo;
      return true;
    }
    return false;
  }

  getObjetivo() {
    return this.#objetivo;
  }

  setPlano(plano) {
    if (plano) {
      this.#plano = plano;
      return true;
    }
    return false;
  }

  getPlano() {
    return this.#plano;
  }
}
