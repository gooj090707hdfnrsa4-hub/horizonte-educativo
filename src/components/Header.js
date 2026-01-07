import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Header.css';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          🎓 Horizonte Educativo
        </Link>
        
        <button 
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <nav className={`nav ${menuOpen ? 'active' : ''}`}>
          <Link to="/" onClick={() => setMenuOpen(false)}>Inicio</Link>
          <Link to="/metodologias-agiles" onClick={() => setMenuOpen(false)}>Metodologías Ágiles</Link>
          <Link to="/frameworks-web" onClick={() => setMenuOpen(false)}>Frameworks Web</Link>
          <Link to="/habitos-estudio" onClick={() => setMenuOpen(false)}>Hábitos de Estudio</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
