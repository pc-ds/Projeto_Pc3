import { useEffect, useState } from 'react';
import {
  atualizarAluno, criarAluno, listarAlunos, removerAluno,
} from '../../servicos/alunoServico.js';
import { listarTreinosDoAluno, removerTreino } from '../../servicos/treinoServico.js';
import { mascararCpf, somenteDigitos } from '../../utils/cpf.js';

const PLANOS = ['Mensal', 'Trimestral', 'Semestral', 'Anual'];
const FORM_VAZIO = { cpf: '', nome: '', idade: '', objetivo: '', plano: PLANOS[0] };

export default function PaginaAlunos() {
  const [alunos, setAlunos] = useState([]);
  const [form, setForm] = useState(FORM_VAZIO);
  const [editandoCpf, setEditandoCpf] = useState(null);
  const [erro, setErro] = useState('');
  const [alunoTreinos, setAlunoTreinos] = useState(null);
  const [treinos, setTreinos] = useState([]);

  async function carregarAlunos() { setAlunos(await listarAlunos()); }
  useEffect(() => { carregarAlunos().catch((e) => setErro(e.message)); }, []);

  function atualizarCampo(evento) {
    const { name, value } = evento.target;
    setForm((atual) => ({ ...atual, [name]: name === 'cpf' ? somenteDigitos(value).slice(0, 11) : value }));
  }
  function cancelar() { setEditandoCpf(null); setForm(FORM_VAZIO); setErro(''); }
  function editar(aluno) {
    setEditandoCpf(aluno.cpf);
    setForm({ cpf: aluno.cpf, nome: aluno.nome, idade: String(aluno.idade), objetivo: aluno.objetivo, plano: aluno.plano });
    setErro('');
  }
  async function salvar(evento) {
    evento.preventDefault();
    try {
      if (editandoCpf) await atualizarAluno(editandoCpf, form);
      else await criarAluno(form);
      await carregarAlunos(); cancelar();
    } catch (e) { setErro(e.message); }
  }
  async function excluir(aluno) {
    if (!window.confirm(`Excluir o aluno ${aluno.nome}? Todos os treinos dele também serão removidos.`)) return;
    try {
      await removerAluno(aluno.cpf); await carregarAlunos();
      if (editandoCpf === aluno.cpf) cancelar();
      if (alunoTreinos?.cpf === aluno.cpf) { setAlunoTreinos(null); setTreinos([]); }
    } catch (e) { setErro(e.message); }
  }
  async function verTreinos(aluno) {
    try {
      setErro('');
      setTreinos(await listarTreinosDoAluno(aluno.cpf));
      setAlunoTreinos(aluno);
    } catch (e) { setErro(e.message); }
  }
  async function excluirTreino(treino) {
    if (!window.confirm('Excluir este treino?')) return;
    try {
      await removerTreino(treino.id);
      setTreinos(await listarTreinosDoAluno(alunoTreinos.cpf));
    } catch (e) { setErro(e.message); }
  }

  return (
    <section>
      <h2>Alunos</h2>
      <form className="formulario" onSubmit={salvar}>
        <h3>{editandoCpf ? 'Editando aluno' : 'Novo aluno'}</h3>
        <label>CPF<input name="cpf" value={mascararCpf(form.cpf)} onChange={atualizarCampo} placeholder="000.000.000-00" inputMode="numeric" maxLength="14" disabled={editandoCpf !== null} /></label>
        <label>Nome<input name="nome" value={form.nome} onChange={atualizarCampo} /></label>
        <label>Idade<input name="idade" type="number" min="1" value={form.idade} onChange={atualizarCampo} /></label>
        <label>Objetivo<input name="objetivo" value={form.objetivo} onChange={atualizarCampo} placeholder="Ex.: hipertrofia" /></label>
        <label>Plano<select name="plano" value={form.plano} onChange={atualizarCampo}>{PLANOS.map((plano) => <option key={plano}>{plano}</option>)}</select></label>
        {erro && <p className="erro" role="alert">{erro}</p>}
        <div className="acoes"><button type="submit">{editandoCpf ? 'Salvar alterações' : 'Cadastrar'}</button>
          {editandoCpf && <button type="button" className="secundario" onClick={cancelar}>Cancelar</button>}
        </div>
      </form>

      {alunos.length === 0 ? <p className="vazio">Nenhum aluno cadastrado.</p> : (
        <table><thead><tr><th>Nome</th><th>CPF</th><th>Idade</th><th>Objetivo</th><th>Plano</th><th>Ações</th></tr></thead>
          <tbody>{alunos.map((aluno) => <tr key={aluno.cpf}>
            <td>{aluno.nome}</td><td>{mascararCpf(aluno.cpf)}</td><td>{aluno.idade}</td><td>{aluno.objetivo}</td><td>{aluno.plano}</td>
            <td className="acoes">
              <button type="button" onClick={() => editar(aluno)}>Editar</button>
              <button type="button" onClick={() => verTreinos(aluno)}>Ver treinos</button>
              <button type="button" className="perigo" onClick={() => excluir(aluno)}>Excluir</button>
            </td>
          </tr>)}</tbody>
        </table>
      )}

      {alunoTreinos && <section className="painel-treinos">
        <div className="acoes"><h3>Treinos de {alunoTreinos.nome}</h3><button type="button" className="secundario" onClick={() => setAlunoTreinos(null)}>Fechar</button></div>
        {treinos.length === 0 ? <p className="vazio">Este aluno ainda não possui treinos.</p> : (
          <div className="lista-treinos">{treinos.map((treino) => <article className="item-treino" key={treino.id}>
            <h4>Treino {treino.numero}</h4><p><strong>Professor:</strong> {treino.nomeProfessor || mascararCpf(treino.cpfProfessor)}</p>
            <p><strong>Frequência:</strong> {treino.frequencia} vez(es) por semana</p>
            <p><strong>Exercícios:</strong></p><ul>{treino.exercicios.map((exercicio, i) => <li key={`${treino.id}-${i}`}>{exercicio}</li>)}</ul>
            <button type="button" className="perigo" onClick={() => excluirTreino(treino)}>Excluir treino</button>
          </article>)}</div>
        )}
      </section>}
    </section>
  );
}
