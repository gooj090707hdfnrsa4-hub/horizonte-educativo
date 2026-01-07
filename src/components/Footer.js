import React from 'react';
import '../styles/Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Horizonte Educativo</h3>
          <p>Transformando el futuro a través de la educación de calidad</p>
        </div>

        <div className="footer-section">
          <h4>Secciones</h4>
          <ul>
            <li>Metodologías Ágiles</li>
            <li>Frameworks Web</li>
            <li>Hábitos de Estudio</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contacto</h4>
          <p>📧 contacto@horizonteeducativo.com</p>
          <p>📱 +52 55 1234 5678</p>
        </div>

        <div className="footer-section">
          <h4>Síguenos</h4>
          <div className="social-links">
            <a href="#YouTube">YouTube</a>
            <a href="#instagram">Instagram</a>
            <a href="#TikTok">TikTok</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2024 Horizonte Educativo.</p>
      </div>
    </footer>
  );
}

export default Footer;
