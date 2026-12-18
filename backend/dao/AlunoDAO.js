export default class AlunoDAO {
  constructor(db) {
    this.db = db;
  }

  listar() {
    return this.db.prepare('SELECT * FROM alunos ORDER BY nome').all();
  }

  buscarPorCpf(cpf) {
    return this.db.prepare('SELECT * FROM alunos WHERE cpf = ?').get(cpf);
  }

  salvar(aluno) {
    this.db.prepare('INSERT INTO alunos (cpf,nome,idade,objetivo,plano) VALUES (?,?,?,?,?)')
      .run(aluno.cpf, aluno.nome, aluno.idade, aluno.objetivo, aluno.plano);
    return this.buscarPorCpf(aluno.cpf);
  }

  atualizar(cpf, aluno) {
    const resultado = this.db.prepare('UPDATE alunos SET nome=?,idade=?,objetivo=?,plano=? WHERE cpf=?')
      .run(aluno.nome, aluno.idade, aluno.objetivo, aluno.plano, cpf);
    return resultado.changes ? this.buscarPorCpf(cpf) : undefined;
  }

  remover(cpf) {
    return this.db.prepare('DELETE FROM alunos WHERE cpf=?').run(cpf).changes > 0;
  }
}
