import React from 'react';
import TemaCard from '../components/TemaCard';
import ContactForm from '../components/ContactForm';
import '../styles/Inicio.css';

function Inicio() {
  return (
    <div className="inicio">
      <section className="banner">
        <div className="banner-content">
          <h1>Bienvenido a tu futuro</h1>
          <p className="banner-subtitle">
            Clases diseñadas para ti
          </p>
          <p className="banner-description">
            Descubre contenidos educativos de calidad en hábitos educativos, 
            programación y metodologías ágiles
          </p>
          <div className="banner-icon">🎓</div>
        </div>
      </section>

      <section className="about-section">
        <div className="about-container">
          <div className="about-card">
            <h2>¿Quiénes Somos?</h2>
            <p>
              Somos una plataforma educativa comprometida con la transformación 
              del aprendizaje a través de contenidos de calidad, metodologías 
              innovadoras y un enfoque práctico que prepara a los estudiantes 
              para los desafíos del mundo actual.
            </p>
          </div>

          <div className="about-card">
            <h2>Nuestro Objetivo</h2>
            <p>
              Democratizar el acceso a la educación de calidad, ofreciendo 
              recursos educativos en programación, metodologías ágiles y 
              hábitos de estudio que potencien el desarrollo profesional y 
              personal de nuestros estudiantes.
            </p>
          </div>
        </div>
      </section>

      <section className="temas-section">
        <h2>Disponemos de 3 niveles educativos</h2>
        <div className="temas-grid">
          <TemaCard
            titulo="METODOLOGÍAS ÁGILES"
            icono="👥"
            descripcion="Trabajo de forma efectiva en equipo"
            color="#6BA3FF"
            link="/metodologias-agiles"
          />
          <TemaCard
            titulo="PROGRAMACIÓN"
            icono="💻"
            descripcion="Código integrado y frameworks esenciales"
            color="#7ED957"
            link="/frameworks-web"
          />
          <TemaCard
            titulo="HÁBITOS SALUDABLES"
            icono="💛"
            descripcion="Aprende a cuidar de salud física y mental"
            color="#FFD93D"
            link="/habitos-estudio"
          />
        </div>
      </section>

      <ContactForm />
    </div>
  );
}

export default Inicio;
