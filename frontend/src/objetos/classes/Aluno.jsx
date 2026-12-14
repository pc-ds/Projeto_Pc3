import Pessoa from './Pessoa.jsx';
import Treino from './Treino.jsx';

export default class Aluno extends Pessoa {
  #objetivo;
  #plano;
  #treinos = [];

  constructor(cpf, nome, idade, objetivo, plano) {
    super();
    this.setCpf(cpf);
    this.setIdade(idade);
    this.setNome(nome);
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

  getTreinos() {
    return this.#treinos;
  }

  adicionarTreino(treino) {
    if (treino && treino instanceof Treino) {
      this.#treinos.push(treino);
      return true;
    }
    return false;
  }

  removerTreino(treino) {
    if (treino && treino instanceof Treino) {
      const index = this.#treinos.indexOf(treino);
      if (index > -1) {
        this.#treinos.splice(index, 1);
        return true;
      }
    }
    return false;
  }

  // Os campos são privados, então o JSON.stringify precisa desta ajuda.
  // Os treinos ainda não são salvos.
  toJSON() {
    return {
      cpf: this.getCpf(),
      nome: this.getNome(),
      idade: this.getIdade(),
      objetivo: this.getObjetivo(),
      plano: this.getPlano(),
    };
  }

  static fromJSON(dados) {
    return new Aluno(
      dados.cpf,
      dados.nome,
      dados.idade,
      dados.objetivo,
      dados.plano,
    );
  }
}
