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

  // Cada aluno tem no máximo um treino por professor, então o CPF do
  // professor basta para achar o treino. Devolve undefined se não existir.
  buscarTreino(idTreino) {
    return this.#treinos.find((treino) => treino.getId() === idTreino);
  }

  toJSON() {
    return {
      cpf: this.getCpf(),
      nome: this.getNome(),
      idade: this.getIdade(),
      objetivo: this.getObjetivo(),
      plano: this.getPlano(),
      treinos: this.getTreinos().map((treino) => treino.toJSON()),
    };
  }

  static fromJSON(dados) {
    const aluno = new Aluno(
      dados.cpf,
      dados.nome,
      dados.idade,
      dados.objetivo,
      dados.plano,
    );

    // `?? []` usa uma lista vazia se o aluno foi salvo antes de existirem treinos
    const proximosNumeros = new Map();
    for (const dadosTreino of dados.treinos ?? []) {
      const cpfProfessor = dadosTreino.cpfProfessor;
      const numero = dadosTreino.numero ?? (proximosNumeros.get(cpfProfessor) ?? 0) + 1;
      proximosNumeros.set(cpfProfessor, Math.max(proximosNumeros.get(cpfProfessor) ?? 0, numero));
      aluno.adicionarTreino(Treino.fromJSON({ ...dadosTreino, numero }));
    }

    return aluno;
  }
}
