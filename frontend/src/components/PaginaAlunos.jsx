import { useEffect, useState } from 'react';
import {
  atualizarAluno,
  criarAluno,
  listarAlunos,
  removerAluno,
} from '../servicos/alunoServico.js';
import { mascararCpf, somenteDigitos } from '../utils/cpf.js';

const PLANOS = ['Mensal', 'Trimestral', 'Semestral', 'Anual'];
const FORM_VAZIO = { cpf: '', nome: '', idade: '', objetivo: '', plano: PLANOS[0] };

export default function PaginaAlunos() {
  const [alunos, setAlunos] = useState([]);
  const [form, setForm] = useState(FORM_VAZIO);
  // CPF do aluno que está sendo editado (null = cadastrando um novo)
  const [editandoCpf, setEditandoCpf] = useState(null);
  const [erro, setErro] = useState('');

  useEffect(() => {
    let ativo = true;
    listarAlunos().then((lista) => {
      if (ativo) setAlunos(lista);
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

  function editar(aluno) {
    setEditandoCpf(aluno.cpf);
    setForm({
      cpf: aluno.cpf,
      nome: aluno.nome,
      idade: String(aluno.idade),
      objetivo: aluno.objetivo,
      plano: aluno.plano,
    });
    setErro('');
  }

  async function salvar(evento) {
    evento.preventDefault();
    try {
      if (editandoCpf) {
        await atualizarAluno(editandoCpf, form);
      } else {
        await criarAluno(form);
      }
      setAlunos(await listarAlunos());
      cancelar();
    } catch (e) {
      setErro(e.message);
    }
  }

  async function excluir(aluno) {
    if (!window.confirm(`Excluir o aluno ${aluno.nome}?`)) return;
    try {
      await removerAluno(aluno.cpf);
      setAlunos(await listarAlunos());
      if (editandoCpf === aluno.cpf) cancelar();
    } catch (e) {
      setErro(e.message);
    }
  }

  return (
    <section>
      <h2>Alunos</h2>

      <form className="formulario" onSubmit={salvar}>
        <h3>{editandoCpf ? 'Editando aluno' : 'Novo aluno'}</h3>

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
          Objetivo
          <input
            name="objetivo"
            value={form.objetivo}
            onChange={atualizarCampo}
            placeholder="Ex.: hipertrofia"
          />
        </label>
        <label>
          Plano
          <select name="plano" value={form.plano} onChange={atualizarCampo}>
            {PLANOS.map((plano) => (
              <option key={plano}>{plano}</option>
            ))}
          </select>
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

      {alunos.length === 0 ? (
        <p className="vazio">Nenhum aluno cadastrado.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Nome</th>
              <th>CPF</th>
              <th>Idade</th>
              <th>Objetivo</th>
              <th>Plano</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {alunos.map((aluno) => (
              <tr key={aluno.cpf}>
                <td>{aluno.nome}</td>
                <td>{mascararCpf(aluno.cpf)}</td>
                <td>{aluno.idade}</td>
                <td>{aluno.objetivo}</td>
                <td>{aluno.plano}</td>
                <td className="acoes">
                  <button type="button" onClick={() => editar(aluno)}>
                    Editar
                  </button>
                  <button
                    type="button"
                    className="perigo"
                    onClick={() => excluir(aluno)}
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
