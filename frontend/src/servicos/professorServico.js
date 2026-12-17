import { somenteDigitos } from '../utils/cpf.js';
import { requisicaoApi } from './api.js';

function validar(dados, cpfObrigatorio = true) {
  const cpf = somenteDigitos(dados.cpf);
  const valores = {
    nome: String(dados.nome ?? '').trim(),
    idade: Number(dados.idade),
    especialidade: String(dados.especialidade ?? '').trim(),
    registro: String(dados.registro ?? '').trim(),
  };
  if (cpfObrigatorio && cpf.length !== 11) throw new Error('O CPF deve ter 11 dígitos.');
  if (!valores.nome) throw new Error('Informe o nome.');
  if (!Number.isInteger(valores.idade) || valores.idade < 1 || valores.idade > 120) throw new Error('Informe uma idade válida (de 1 a 120).');
  if (!valores.especialidade) throw new Error('Informe a especialidade.');
  if (!valores.registro) throw new Error('Informe o registro profissional.');
  return cpfObrigatorio ? { cpf, ...valores } : valores;
}

export const listarProfessores = () => requisicaoApi('/professores');
export const criarProfessor = (dados) => requisicaoApi('/professores', { method: 'POST', body: JSON.stringify(validar(dados)) });
export const atualizarProfessor = (cpf, dados) => requisicaoApi(`/professores/${somenteDigitos(cpf)}`, {
  method: 'PUT', body: JSON.stringify(validar(dados, false)),
});
export const removerProfessor = (cpf) => requisicaoApi(`/professores/${somenteDigitos(cpf)}`, { method: 'DELETE' });
