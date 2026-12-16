import Pessoa from './Pessoa.jsx';

// Os treinos não ficam no professor: ficam dentro de cada aluno. Para saber os
// treinos de um professor, use academia.buscarTreinosDoProfessor(cpf).
export default class Professor extends Pessoa {
  #especialidade;
  #registro;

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
