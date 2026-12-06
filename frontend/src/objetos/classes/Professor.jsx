import Pessoa from './Pessoa.jsx';
import Treino from './Treino.jsx';

export default class Professor extends Pessoa {
  #especialidade;
  #registro;
  #treinos;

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
