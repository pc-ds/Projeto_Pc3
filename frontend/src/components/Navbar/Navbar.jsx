import { NavLink } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  return (
    <header className="topo">
      <div className="topo-marca">
        <span className="topo-logo" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6.5 6.5h11M6.5 17.5h11M3 10v4M21 10v4M7 4v16M17 4v16" />
          </svg>
        </span>
        <div>
          <h1 className="topo-titulo">Sistema de Academia</h1>
          <p className="topo-subtitulo">Gestão de alunos, professores e planos</p>
        </div>
      </div>

      <nav className="nav" aria-label="Navegação principal">
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/alunos">Alunos</NavLink>
        <NavLink to="/professores">Professores</NavLink>
      </nav>
    </header>
  );
}
