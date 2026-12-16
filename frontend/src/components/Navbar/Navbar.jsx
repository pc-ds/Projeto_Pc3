import { NavLink } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
    return (
        <nav className="nav">

            <NavLink to="/alunos">
                Alunos
            </NavLink>

            <NavLink to="/professores">
                Professores
            </NavLink>

        </nav>
    )
}