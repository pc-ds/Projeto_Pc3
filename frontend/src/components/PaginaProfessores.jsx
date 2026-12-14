import { useEffect, useState } from 'react';
import {
  atualizarProfessor,
  criarProfessor,
  listarProfessores,
  removerProfessor,
} from '../servicos/professorServico.js';
import { mascararCpf, somenteDigitos } from '../utils/cpf.js';

const FORM_VAZIO = { cpf: '', nome: '', idade: '', especialidade: '', registro: '' };

export default function PaginaProfessores() {
  const [professores, setProfessores] = useState([]);
  const [form, setForm] = useState(FORM_VAZIO);
  // CPF do professor que está sendo editado (null = cadastrando um novo)
  const [editandoCpf, setEditandoCpf] = useState(null);
  const [erro, setErro] = useState('');

  useEffect(() => {
    let ativo = true;
    listarProfessores().then((lista) => {
      if (ativo) setProfessores(lista);
    });
    return () => {
      ativo = false;
    };
  }, []);

  function atualizarCampo(evento) {
    const { name, value } = evento.target;
    // No CPF, guarda só os 11 primeiros dígitos; a máscara é só visual
    const novoValor = name === 'cpf' ? somenteDigitos(value).slice(0, 11) : value;
    setForm({ ...form, [name]: novoValor });
  }

  function cancelar() {
    setEditandoCpf(null);
    setForm(FORM_VAZIO);
    setErro('');
  }

  function editar(professor) {
    setEditandoCpf(professor.cpf);
    setForm({
      cpf: professor.cpf,
      nome: professor.nome,
      idade: String(professor.idade),
      especialidade: professor.especialidade,
      registro: professor.registro,
    });
    setErro('');
  }

  async function salvar(evento) {
    evento.preventDefault();
    try {
      if (editandoCpf) {
        await atualizarProfessor(editandoCpf, form);
      } else {
        await criarProfessor(form);
      }
      setProfessores(await listarProfessores());
      cancelar();
    } catch (e) {
      setErro(e.message);
    }
  }

  async function excluir(professor) {
    if (!window.confirm(`Excluir o professor ${professor.nome}?`)) return;
    try {
      await removerProfessor(professor.cpf);
      setProfessores(await listarProfessores());
      if (editandoCpf === professor.cpf) cancelar();
    } catch (e) {
      setErro(e.message);
    }
  }

  return (
    <section>
      <h2>Professores</h2>

      <form className="formulario" onSubmit={salvar}>
        <h3>{editandoCpf ? 'Editando professor' : 'Novo professor'}</h3>

        <label>
          CPF
          <input
            name="cpf"
            value={mascararCpf(form.cpf)}
            onChange={atualizarCampo}
            placeholder="000.000.000-00"
            inputMode="numeric"
            maxLength="14"
            disabled={editandoCpf !== null}
          />
        </label>
        <label>
          Nome
          <input name="nome" value={form.nome} onChange={atualizarCampo} />
        </label>
        <label>
          Idade
          <input
            name="idade"
            type="number"
            min="1"
            value={form.idade}
            onChange={atualizarCampo}
          />
        </label>
        <label>
          Especialidade
          <input
            name="especialidade"
            value={form.especialidade}
            onChange={atualizarCampo}
            placeholder="Ex.: musculação"
          />
        </label>
        <label>
          Registro
          <input
            name="registro"
            value={form.registro}
            onChange={atualizarCampo}
            placeholder="Ex.: CREF 000000-G/DF"
          />
        </label>

        {erro && (
          <p className="erro" role="alert">
            {erro}
          </p>
        )}

        <div className="acoes">
          <button type="submit">
            {editandoCpf ? 'Salvar alterações' : 'Cadastrar'}
          </button>
          {editandoCpf && (
            <button type="button" className="secundario" onClick={cancelar}>
              Cancelar
            </button>
          )}
        </div>
      </form>

      {professores.length === 0 ? (
        <p className="vazio">Nenhum professor cadastrado.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Nome</th>
              <th>CPF</th>
              <th>Idade</th>
              <th>Especialidade</th>
              <th>Registro</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {professores.map((professor) => (
              <tr key={professor.cpf}>
                <td>{professor.nome}</td>
                <td>{mascararCpf(professor.cpf)}</td>
                <td>{professor.idade}</td>
                <td>{professor.especialidade}</td>
                <td>{professor.registro}</td>
                <td className="acoes">
                  <button type="button" onClick={() => editar(professor)}>
                    Editar
                  </button>
                  <button
                    type="button"
                    className="perigo"
                    onClick={() => excluir(professor)}
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
