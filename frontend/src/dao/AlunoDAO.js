export default class AlunoDAO {

    #alunos = []

    salvar(aluno) {
    if (!aluno || this.buscarporID(aluno.id)) {
        return false; // não salvou
    }

    this.#alunos.push(aluno);
    return true; // salvou
}

    buscarporID(id) {
        return this.#alunos.find( c => c.id === id);
    }

    remover(id) {
    const indice = this.#alunos.findIndex(a => a.id === id);

    if (indice === -1) {
        return false; // não encontrou
    }

    this.#alunos.splice(indice, 1); // remove 1 item nessa posição
    return true;
}

listar() {
    return [...this.#alunos]; // devolve uma cópia
}

atualizar(aluno) {
    if (!aluno) {
        return false;
    }

    const indice = this.#alunos.findIndex(a => a.id === aluno.id);

    if (indice === -1) {
        return false; // não encontrou
    }

    this.#alunos[indice] = aluno;
    return true;
}

}