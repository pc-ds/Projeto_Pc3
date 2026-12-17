import { somenteDigitos } from '../utils/cpf.js';
import { requisicaoApi } from './api.js';

function validar(dados, cpfObrigatorio = true) {
  const cpf = somenteDigitos(dados.cpf);
  const valores = {
    nome: String(dados.nome ?? '').trim(),
    idade: Number(dados.idade),
    objetivo: String(dados.objetivo ?? '').trim(),
    plano: String(dados.plano ?? '').trim(),
  };
  if (cpfObrigatorio && cpf.length !== 11) throw new Error('O CPF deve ter 11 dígitos.');
  if (!valores.nome) throw new Error('Informe o nome.');
  if (!Number.isInteger(valores.idade) || valores.idade < 1 || valores.idade > 120) throw new Error('Informe uma idade válida (de 1 a 120).');
  if (!valores.objetivo) throw new Error('Informe o objetivo.');
  if (!valores.plano) throw new Error('Escolha um plano.');
  return cpfObrigatorio ? { cpf, ...valores } : valores;
}

export const listarAlunos = () => requisicaoApi('/alunos');
export const criarAluno = (dados) => requisicaoApi('/alunos', { method: 'POST', body: JSON.stringify(validar(dados)) });
export const atualizarAluno = (cpf, dados) => requisicaoApi(`/alunos/${somenteDigitos(cpf)}`, {
  method: 'PUT', body: JSON.stringify(validar(dados, false)),
});
export const removerAluno = (cpf) => requisicaoApi(`/alunos/${somenteDigitos(cpf)}`, { method: 'DELETE' });
