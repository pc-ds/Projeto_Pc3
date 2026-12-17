import Aluno from './Aluno.jsx';
import Professor from './Professor.jsx';
import Treino from './Treino.jsx';

// Guarda os alunos e professores em arrays comuns.
// O CPF é o identificador: não pode haver dois alunos (nem dois professores)
// com o mesmo CPF.
export default class Academia {
  #alunos = [];
  #professores = [];

  // ---------- Alunos ----------

  adicionarAluno(aluno) {
    if (!(aluno instanceof Aluno)) return false;
    if (this.buscarAluno(aluno.getCpf())) return false;

    this.#alunos.push(aluno);
    return true;
  }

  // Devolve o aluno ou undefined, se não existir
  buscarAluno(cpf) {
    return this.#alunos.find((aluno) => aluno.getCpf() === cpf);
  }

  // Os treinos ficam dentro do aluno, então saem junto com ele
  removerAluno(cpf) {
    const indice = this.#alunos.findIndex((aluno) => aluno.getCpf() === cpf);
    if (indice === -1) return false;

    this.#alunos.splice(indice, 1);
    return true;
  }

  // .slice() devolve uma cópia, para ninguém mexer no array interno de fora
  listarAlunos() {
    return this.#alunos.slice();
  }

  // ---------- Professores ----------

  adicionarProfessor(professor) {
    if (!(professor instanceof Professor)) return false;
    if (this.buscarProfessor(professor.getCpf())) return false;

    this.#professores.push(professor);
    return true;
  }

  buscarProfessor(cpf) {
    return this.#professores.find((professor) => professor.getCpf() === cpf);
  }

  // Recusa (devolve false) se o professor não existe OU se ainda tem treinos,
  // para nenhum treino ficar apontando para um professor que não existe mais
  removerProfessor(cpf) {
    const indice = this.#professores.findIndex(
      (professor) => professor.getCpf() === cpf,
    );
    if (indice === -1) return false;
    if (this.buscarTreinosDoProfessor(cpf).length > 0) return false;

    this.#professores.splice(indice, 1);
    return true;
  }

  listarProfessores() {
    return this.#professores.slice();
  }

  // ---------- Treinos ----------
  // Os treinos ficam guardados dentro do aluno. Cada aluno tem no máximo um
  // treino por professor: o par (CPF do aluno, CPF do professor) identifica
  // o treino.

   // Qual número terá o próximo treino que este aluno receber deste professor.
  // Usa o maior número que já existe + 1 (e não a quantidade de treinos),
  // para nunca repetir um id depois de uma exclusão: se existem os treinos
  // 1, 2 e 3 e o 2 é excluído, o próximo é o 4, não o 3.
  proximoNumeroDoTreino(cpfAluno, cpfProfessor) {
    let maior = 0;
    for (const treino of this.buscarTreinosDoAluno(cpfAluno)) {
      if (treino.getCpfProfessor() === cpfProfessor && treino.getNumero() > maior) {
        maior = treino.getNumero();
      }
    }
    return maior + 1;
  }

  // Devolve false se o aluno ou o professor não existem, se o treino não tem
  // número ou se já existe um treino com o mesmo id
  adicionarTreino(treino) {
    if (!(treino instanceof Treino)) return false;
    if (!treino.getNumero()) return false;

    const aluno = this.buscarAluno(treino.getCpfAluno());
    if (!aluno) return false;
    if (!this.buscarProfessor(treino.getCpfProfessor())) return false;
    if (aluno.buscarTreino(treino.getId())) return false;

    return aluno.adicionarTreino(treino);
  }

  // Procura o treino pelo id, em todos os alunos. Devolve undefined se não existir.
  buscarTreino(idTreino) {
    for (const aluno of this.#alunos) {
      const treino = aluno.buscarTreino(idTreino);
      if (treino) return treino;
    }
    return undefined;
  }

  removerTreino(idTreino) {
    for (const aluno of this.#alunos) {
      const treino = aluno.buscarTreino(idTreino);
      if (treino) return aluno.removerTreino(treino);
    }
    return false;
  }
  
  buscarTreinosDoAluno(cpfAluno) {
    const aluno = this.buscarAluno(cpfAluno);
    return aluno ? aluno.getTreinos().slice() : [];
  }

  // Percorre todos os alunos e devolve pares { aluno, treino } com os treinos
  // do professor. O aluno vem junto para quem chama poder mostrar o nome dele.
  buscarTreinosDoProfessor(cpfProfessor) {
    const pares = [];
    for (const aluno of this.#alunos) {
      for (const treino of aluno.getTreinos()) {
        if (treino.getCpfProfessor() === cpfProfessor) {
          pares.push({ aluno, treino });
        }
      }
    }
    return pares;
  }
}
