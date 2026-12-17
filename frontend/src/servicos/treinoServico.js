import { somenteDigitos } from '../utils/cpf.js';
import { requisicaoApi } from './api.js';

export const listarTreinos = () => requisicaoApi('/treinos');
export const listarTreinosDoAluno = (cpf) => listarTreinos().then((lista) => lista.filter((treino) => treino.cpfAluno === somenteDigitos(cpf)));
export const listarTreinosDoProfessor = (cpf) => listarTreinos().then((lista) => lista.filter((treino) => treino.cpfProfessor === somenteDigitos(cpf)));
export const criarTreino = (dados) => requisicaoApi('/treinos', {
  method: 'POST',
  body: JSON.stringify({ ...dados, cpfAluno: somenteDigitos(dados.cpfAluno), cpfProfessor: somenteDigitos(dados.cpfProfessor) }),
});
export const atualizarTreino = (id, dados) => requisicaoApi(`/treinos/${id}`, {
  method: 'PUT',
  body: JSON.stringify({ ...dados, cpfAluno: somenteDigitos(dados.cpfAluno), cpfProfessor: somenteDigitos(dados.cpfProfessor) }),
});
export const removerTreino = (id) => requisicaoApi(`/treinos/${id}`, { method: 'DELETE' });
export const relatorioTreinosPorProfessor = () => requisicaoApi('/relatorios/treinos-por-professor');
