import Pessoa from './Pessoa.jsx';
import Treino from './Treino.jsx';

export default class Professor extends Pessoa {
  #especialidade;
  #registro;
  #treinos = [];

  constructor(cpf, nome, idade, especialidade, registro) {
    super();
    this.setCpf(cpf);
    this.setIdade(idade);
    this.setNome(nome);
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
    if (registro) {
      this.#registro = registro;
      return true;
    }
    return false;
  }

  getRegistro() {
    return this.#registro;
  }

  setTreinos(treinos) {
    if (treinos) {
      this.#treinos = treinos;
      return true;
    }
    return false;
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
      especialidade: this.getEspecialidade(),
      registro: this.getRegistro(),
    };
  }

  static fromJSON(dados) {
    return new Professor(
      dados.cpf,
      dados.nome,
      dados.idade,
      dados.especialidade,
      dados.registro,
    );
  }
}
