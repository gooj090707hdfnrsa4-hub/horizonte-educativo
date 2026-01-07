import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/TemaCard.css';

function TemaCard({ titulo, icono, descripcion, color, link }) {
  return (
    <Link to={link} className="tema-card" style={{ borderColor: color }}>
      <div className="tema-icon" style={{ backgroundColor: color }}>
        {icono}
      </div>
      <h3>{titulo}</h3>
      <p>{descripcion}</p>
      <button className="ver-mas-btn" style={{ backgroundColor: color }}>
        Ver más →
      </button>
    </Link>
  );
}

export default TemaCard;
