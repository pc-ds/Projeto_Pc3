import Pessoa from './Pessoa.jsx';

export default class Aluno extends Pessoa {
  static #ultimoNumero = 0;

  #objetivo;
  #plano;
  #treinos = [];

  // `id` só deve ser passado ao restaurar um aluno salvo; ao cadastrar um novo,
  // deixe de fora que o id incremental é gerado automaticamente.
  constructor(cpf, nome, idade, objetivo, plano, id) {
    super();
    if (id === undefined) {
      this.setId(Aluno.#gerarId());
    } else {
      if (typeof id !== 'string' || !id.startsWith('2-') || !this.setId(id)) {
        throw new Error(`Id de aluno inválido: ${id}`);
      }
      // Garante que o próximo id gerado não repita um que já existe
      Aluno.restaurarContador(Number(id.slice(2)));
    }
    this.setCpf(cpf);
    this.setIdade(idade);
    this.setNome(nome);
    this.setObjetivo(objetivo);
    this.setPlano(plano);
  }

  static getUltimoNumero() {
    return Aluno.#ultimoNumero;
  }

  // Só avança o contador (nunca recua), para não repetir ids já usados
  static restaurarContador(numero) {
    if (Number.isInteger(numero) && numero > Aluno.#ultimoNumero) {
      Aluno.#ultimoNumero = numero;
    }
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

  getTreinos(){
      return this.#treinos;
    }
  
    adicionarTreino(treino){
      if(treino && treino instanceof Treino){
          this.#treinos.push(treino);
          return true;
      }
      return false;
    }
  
    removerTreino(treino){
      if(treino && treino instanceof Treino){
          const index = this.#treinos.indexOf(treino);
          if(index > -1){
              this.#treinos.splice(index, 1);
              return true;
          }
      }
      return false;
    }

  toJSON() {
    return {
      id: this.getId(),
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
      dados.id,
    );
  }
}
