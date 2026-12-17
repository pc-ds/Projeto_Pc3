import { useEffect, useState } from 'react';
import {
  atualizarProfessor, criarProfessor, listarProfessores, removerProfessor,
} from '../../servicos/professorServico.js';
import { listarAlunos } from '../../servicos/alunoServico.js';
import { criarTreino, listarTreinosDoProfessor, removerTreino } from '../../servicos/treinoServico.js';
import { mascararCpf, somenteDigitos } from '../../utils/cpf.js';

const FORM_VAZIO = { cpf: '', nome: '', idade: '', especialidade: '', registro: '' };
const TREINO_VAZIO = { cpfAluno: '', exercicios: '', frequencia: '3' };

export default function PaginaProfessores() {
  const [professores, setProfessores] = useState([]);
  const [alunos, setAlunos] = useState([]);
  const [form, setForm] = useState(FORM_VAZIO);
  const [editandoCpf, setEditandoCpf] = useState(null);
  const [erro, setErro] = useState('');
  const [professorTreino, setProfessorTreino] = useState(null);
  const [formTreino, setFormTreino] = useState(TREINO_VAZIO);
  const [professorLista, setProfessorLista] = useState(null);
  const [treinos, setTreinos] = useState([]);

  async function carregarProfessores() { setProfessores(await listarProfessores()); }
  useEffect(() => {
    Promise.all([listarProfessores(), listarAlunos()])
      .then(([listaProfessores, listaAlunos]) => { setProfessores(listaProfessores); setAlunos(listaAlunos); })
      .catch((e) => setErro(e.message));
  }, []);

  function atualizarCampo(evento) {
    const { name, value } = evento.target;
    setForm((atual) => ({ ...atual, [name]: name === 'cpf' ? somenteDigitos(value).slice(0, 11) : value }));
  }
  function cancelar() { setEditandoCpf(null); setForm(FORM_VAZIO); setErro(''); }
  function editar(professor) {
    setEditandoCpf(professor.cpf);
    setForm({ cpf: professor.cpf, nome: professor.nome, idade: String(professor.idade), especialidade: professor.especialidade, registro: professor.registro });
    setErro('');
  }
  async function salvar(evento) {
    evento.preventDefault();
    try {
      if (editandoCpf) await atualizarProfessor(editandoCpf, form);
      else await criarProfessor(form);
      await carregarProfessores(); cancelar();
    } catch (e) { setErro(e.message); }
  }
  async function excluir(professor) {
    if (!window.confirm(`Excluir o professor ${professor.nome}?`)) return;
    try {
      await removerProfessor(professor.cpf); await carregarProfessores();
      if (editandoCpf === professor.cpf) cancelar();
    } catch (e) { setErro(e.message); }
  }
  function abrirNovoTreino(professor) {
    setProfessorTreino(professor); setFormTreino(TREINO_VAZIO); setErro('');
  }
  async function salvarTreino(evento) {
    evento.preventDefault();
    try {
      await criarTreino({ ...formTreino, cpfProfessor: professorTreino.cpf });
      setProfessorTreino(null);
      setFormTreino(TREINO_VAZIO);
      setErro('');
      if (professorLista?.cpf === professorTreino.cpf) {
        setTreinos(await listarTreinosDoProfessor(professorTreino.cpf));
      }
    } catch (e) { setErro(e.message); }
  }
  async function verTreinos(professor) {
    try {
      setErro('');
      setTreinos(await listarTreinosDoProfessor(professor.cpf));
      setProfessorLista(professor);
    } catch (e) { setErro(e.message); }
  }
  async function excluirTreino(treino) {
    if (!window.confirm('Excluir este treino?')) return;
    try {
      await removerTreino(treino.id);
      setTreinos(await listarTreinosDoProfessor(professorLista.cpf));
    } catch (e) { setErro(e.message); }
  }

  return (
    <section>
      <h2>Professores</h2>
      <form className="formulario" onSubmit={salvar}>
        <h3>{editandoCpf ? 'Editando professor' : 'Novo professor'}</h3>
        <label>CPF<input name="cpf" value={mascararCpf(form.cpf)} onChange={atualizarCampo} placeholder="000.000.000-00" inputMode="numeric" maxLength="14" disabled={editandoCpf !== null} /></label>
        <label>Nome<input name="nome" value={form.nome} onChange={atualizarCampo} /></label>
        <label>Idade<input name="idade" type="number" min="1" value={form.idade} onChange={atualizarCampo} /></label>
        <label>Especialidade<input name="especialidade" value={form.especialidade} onChange={atualizarCampo} placeholder="Ex.: musculação" /></label>
        <label>Registro<input name="registro" value={form.registro} onChange={atualizarCampo} placeholder="Ex.: CREF 000000-G/DF" /></label>
        {erro && <p className="erro" role="alert">{erro}</p>}
        <div className="acoes"><button type="submit">{editandoCpf ? 'Salvar alterações' : 'Cadastrar'}</button>
          {editandoCpf && <button type="button" className="secundario" onClick={cancelar}>Cancelar</button>}
        </div>
      </form>

      {professorTreino && <form className="formulario formulario-treino" onSubmit={salvarTreino}>
        <h3>Novo treino — {professorTreino.nome}</h3>
        <label>Aluno<select required value={formTreino.cpfAluno} onChange={(e) => setFormTreino((atual) => ({ ...atual, cpfAluno: e.target.value }))}>
          <option value="">Selecione um aluno</option>
          {alunos.map((aluno) => <option key={aluno.cpf} value={aluno.cpf}>{aluno.nome} — {mascararCpf(aluno.cpf)}</option>)}
        </select></label>
        <label>Exercícios (um por linha)<textarea required rows="5" value={formTreino.exercicios} onChange={(e) => setFormTreino((atual) => ({ ...atual, exercicios: e.target.value }))} placeholder={'Supino reto\nAgachamento\nRemada'} /></label>
        <label>Frequência (vezes por semana)<input required type="number" min="1" max="7" value={formTreino.frequencia} onChange={(e) => setFormTreino((atual) => ({ ...atual, frequencia: e.target.value }))} /></label>
        {erro && <p className="erro" role="alert">{erro}</p>}
        <div className="acoes"><button type="submit">Salvar treino</button><button type="button" className="secundario" onClick={() => { setProfessorTreino(null); setErro(''); }}>Cancelar</button></div>
      </form>}

      {professores.length === 0 ? <p className="vazio">Nenhum professor cadastrado.</p> : (
        <table><thead><tr><th>Nome</th><th>CPF</th><th>Idade</th><th>Especialidade</th><th>Registro</th><th>Ações</th></tr></thead>
          <tbody>{professores.map((professor) => <tr key={professor.cpf}>
            <td>{professor.nome}</td><td>{mascararCpf(professor.cpf)}</td><td>{professor.idade}</td><td>{professor.especialidade}</td><td>{professor.registro}</td>
            <td className="acoes">
              <button type="button" onClick={() => editar(professor)}>Editar</button>
              <button type="button" onClick={() => abrirNovoTreino(professor)}>Adicionar treino</button>
              <button type="button" onClick={() => verTreinos(professor)}>Ver treinos</button>
              <button type="button" className="perigo" onClick={() => excluir(professor)}>Excluir</button>
            </td>
          </tr>)}</tbody>
        </table>
      )}

      {professorLista && <section className="painel-treinos">
        <div className="acoes"><h3>Treinos de {professorLista.nome}</h3><button type="button" className="secundario" onClick={() => setProfessorLista(null)}>Fechar</button></div>
        {treinos.length === 0 ? <p className="vazio">Este professor ainda não possui treinos.</p> : (
          <div className="lista-treinos">{treinos.map((treino) => <article className="item-treino" key={treino.id}>
            <h4>Treino {treino.numero} — {treino.nomeAluno || mascararCpf(treino.cpfAluno)}</h4>
            <p><strong>Frequência:</strong> {treino.frequencia} vez(es) por semana</p>
            <p><strong>Exercícios:</strong></p><ul>{treino.exercicios.map((exercicio, i) => <li key={`${treino.id}-${i}`}>{exercicio}</li>)}</ul>
            <button type="button" className="perigo" onClick={() => excluirTreino(treino)}>Excluir treino</button>
          </article>)}</div>
        )}
      </section>}
    </section>
  );
}
