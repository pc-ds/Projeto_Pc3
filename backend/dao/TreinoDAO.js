const consulta = `SELECT t.id,t.cpfAluno,a.nome AS nomeAluno,t.cpfProfessor,
  p.nome AS nomeProfessor,t.exercicios,t.frequencia
  FROM treinos t JOIN alunos a ON a.cpf=t.cpfAluno
  JOIN professores p ON p.cpf=t.cpfProfessor`;

function lerTreino(treino) {
  return treino ? { ...treino, exercicios: JSON.parse(treino.exercicios) } : undefined;
}

export default class TreinoDAO {
  constructor(db) {
    this.db = db;
  }

  listar() {
    return this.db.prepare(`${consulta} ORDER BY t.id`).all().map(lerTreino);
  }

  buscarPorId(id) {
    return lerTreino(this.db.prepare(`${consulta} WHERE t.id=?`).get(id));
  }

  salvar(treino) {
    const resultado = this.db.prepare('INSERT INTO treinos (cpfAluno,cpfProfessor,exercicios,frequencia) VALUES (?,?,?,?)')
      .run(treino.cpfAluno, treino.cpfProfessor, JSON.stringify(treino.exercicios), treino.frequencia);
    return this.buscarPorId(resultado.lastInsertRowid);
  }

  atualizar(id, treino) {
    const resultado = this.db.prepare('UPDATE treinos SET cpfAluno=?,cpfProfessor=?,exercicios=?,frequencia=? WHERE id=?')
      .run(treino.cpfAluno, treino.cpfProfessor, JSON.stringify(treino.exercicios), treino.frequencia, id);
    return resultado.changes ? this.buscarPorId(id) : undefined;
  }

  remover(id) {
    return this.db.prepare('DELETE FROM treinos WHERE id=?').run(id).changes > 0;
  }

  relatorioPorProfessor() {
    const grupos = new Map();
    for (const treino of this.listar()) {
      if (!grupos.has(treino.cpfProfessor)) grupos.set(treino.cpfProfessor, {
        cpfProfessor: treino.cpfProfessor,
        nomeProfessor: treino.nomeProfessor,
        quantidadeTreinos: 0,
        treinos: [],
      });
      const grupo = grupos.get(treino.cpfProfessor);
      grupo.quantidadeTreinos += 1;
      grupo.treinos.push(treino);
    }
    return [...grupos.values()];
  }
}
