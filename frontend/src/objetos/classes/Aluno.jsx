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
  setObjetivo(objetivo) { if (objetivo) { this.#objetivo = objetivo; return true; } return false; }
  getObjetivo() { return this.#objetivo; }
  setPlano(plano) { if (plano) { this.#plano = plano; return true; } return false; }
  getPlano() { return this.#plano; }
  getTreinos() { return this.#treinos.slice(); }

  adicionarTreino(treino) {
    if (!(treino instanceof Treino) || this.buscarTreino(treino.getId())) return false;
    this.#treinos.push(treino);
    return true;
  }
  removerTreino(treino) {
    const index = this.#treinos.indexOf(treino);
    if (index < 0) return false;
    this.#treinos.splice(index, 1);
    return true;
  }
  buscarTreino(idTreino) {
    return this.#treinos.find((treino) => treino.getId() === String(idTreino));
  }

  toJSON() {
    return {
      cpf: this.getCpf(), nome: this.getNome(), idade: this.getIdade(),
      objetivo: this.getObjetivo(), plano: this.getPlano(),
      treinos: this.#treinos.map((treino) => treino.toJSON()),
    };
  }
  static fromJSON(dados) {
    const aluno = new Aluno(dados.cpf, dados.nome, dados.idade, dados.objetivo, dados.plano);
    for (const dadosTreino of dados.treinos ?? []) aluno.adicionarTreino(Treino.fromJSON(dadosTreino));
    return aluno;
  }
}
