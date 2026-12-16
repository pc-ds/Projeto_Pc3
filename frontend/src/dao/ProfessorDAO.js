export default class ProfessorDAO {

    #professores = [];

    salvar(professor) {
        if (!professor || this.buscarPorId(professor.id)) {
            return false; // não salvou
        }

        this.#professores.push(professor);
        return true; // salvou
    }

    buscarPorId(id) {
        return this.#professores.find(p => p.id === id);
    }

    remover(id) {
        const indice = this.#professores.findIndex(p => p.id === id);

        if (indice === -1) {
            return false; // não encontrou
        }

        this.#professores.splice(indice, 1);
        return true;
    }

    listar() {
        return [...this.#professores]; // devolve uma cópia
    }

    atualizar(professor) {
        if (!professor) {
            return false;
        }

        const indice = this.#professores.findIndex(p => p.id === professor.id);

        if (indice === -1) {
            return false; // não encontrou
        }

        this.#professores[indice] = professor;
        return true;
    }
}