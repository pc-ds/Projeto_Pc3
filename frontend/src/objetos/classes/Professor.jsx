import Pessoa from './Pessoa.jsx';
import Treino from './Treino.jsx';

export default class Professor extends Pessoa {
  static #ultimoNumero = 0;

  #especialidade;
  #registro;
  #treinos = [];

  constructor(cpf, nome, idade, especialidade, registro) {
    super();
    this.setId(Professor.#gerarId());
    this.setCpf(cpf);
    this.setIdade(idade);
    this.setNome(nome);
    this.setEspecialidade(especialidade);
    this.setRegistro(registro);
  }

  // Gera ids incrementais no formato 1-001, 1-002, ..., 1-999
  static #gerarId() {
    if (Professor.#ultimoNumero >= 999) {
      throw new Error('Limite de 999 professores atingido.');
    }
    Professor.#ultimoNumero += 1;
    return `1-${String(Professor.#ultimoNumero).padStart(3, '0')}`;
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

  setTreinos(treinos){
    if(treinos){
        this.#treinos = treinos;
        return true;
    }
    return false;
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
}
