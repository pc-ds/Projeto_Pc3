
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import PaginaAlunos from './src/components/Pages/PaginaAlunos.jsx';
import PaginaProfessores from './src/components/Pages/PaginaProfessores.jsx';
import Dashboard from './src/components/Dashboard/Dashboard.jsx';

export default function App() {
    return (
        <BrowserRouter>
            <main className="app">
                <Dashboard />

                <Routes>
                    <Route path="/" element={<Navigate to="/Dashboard" />} />
                    <Route path="/alunos" element={<PaginaAlunos />} />
                    <Route path="/professores" element={<PaginaProfessores />} />
                </Routes>
            </main>
        </BrowserRouter>
    );
}
