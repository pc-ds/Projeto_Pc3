export default class ProfessorDAO {
  constructor(db) {
    this.db = db;
  }

  listar() {
    return this.db.prepare('SELECT * FROM professores ORDER BY nome').all();
  }

  buscarPorCpf(cpf) {
    return this.db.prepare('SELECT * FROM professores WHERE cpf=?').get(cpf);
  }

  salvar(professor) {
    this.db.prepare('INSERT INTO professores (cpf,nome,idade,especialidade,registro) VALUES (?,?,?,?,?)')
      .run(professor.cpf, professor.nome, professor.idade, professor.especialidade, professor.registro);
    return this.buscarPorCpf(professor.cpf);
  }

  atualizar(cpf, professor) {
    const resultado = this.db.prepare('UPDATE professores SET nome=?,idade=?,especialidade=?,registro=? WHERE cpf=?')
      .run(professor.nome, professor.idade, professor.especialidade, professor.registro, cpf);
    return resultado.changes ? this.buscarPorCpf(cpf) : undefined;
  }

  remover(cpf) {
    return this.db.prepare('DELETE FROM professores WHERE cpf=?').run(cpf).changes > 0;
  }
}
