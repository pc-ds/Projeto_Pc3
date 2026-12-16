import { useState } from 'react';
import PaginaAlunos from './src/components/Pages/PaginaAlunos.jsx';
import PaginaProfessores from './src/components/Pages/PaginaProfessores.jsx';
import Dashboard from './src/components/Dashboard/Dashboard.jsx';

export default function App() {
  // Qual página está visível: 'alunos' ou 'professores'
  const [aba, setAba] = useState('alunos');

  return (
    <main className="app">
      <Dashboard />

      <nav className="abas">
        <button
          type="button"
          className={aba === 'alunos' ? '' : 'secundario'}
          onClick={() => setAba('alunos')}
        >
          Alunos
        </button>
        <button
          type="button"
          className={aba === 'professores' ? '' : 'secundario'}
          onClick={() => setAba('professores')}
        >
          Professores
        </button>
      </nav>

      {aba === 'alunos' ? <PaginaAlunos /> : <PaginaProfessores />}
    </main>
  );
}
