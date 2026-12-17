import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Navbar from './src/components/Navbar/Navbar.jsx';
import Dashboard from './src/components/Dashboard/Dashboard.jsx';
import PaginaAlunos from './src/components/Pages/PaginaAlunos.jsx';
import PaginaProfessores from './src/components/Pages/PaginaProfessores.jsx';
import './src/components/Pages/Pages.css';

export default function App() {
  return (
    <BrowserRouter>
      <main className="app">
        <Navbar />

        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/Dashboard" element={<Navigate to="/dashboard" replace />} />
          <Route path="/alunos" element={<PaginaAlunos />} />
          <Route path="/professores" element={<PaginaProfessores />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
