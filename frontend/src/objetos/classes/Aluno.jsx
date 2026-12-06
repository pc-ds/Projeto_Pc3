import Pessoa from './Pessoa.jsx';

export default class Aluno extends Pessoa {
  static #ultimoNumero = 0;

  #objetivo;
  #plano;

  constructor(cpf, nome, idade, objetivo, plano) {
    super();
    this.setId(Aluno.#gerarId());
    this.setCpf(cpf);
    this.setIdade(idade);
    this.setNome(nome);
    this.setObjetivo(objetivo);
    this.setPlano(plano);
  }

  // Gera ids incrementais no formato 2-001, 2-002, ..., 2-999
  static #gerarId() {
    if (Aluno.#ultimoNumero >= 999) {
      throw new Error('Limite de 999 alunos atingido.');
    }
    Aluno.#ultimoNumero += 1;
    return `2-${String(Aluno.#ultimoNumero).padStart(3, '0')}`;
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
