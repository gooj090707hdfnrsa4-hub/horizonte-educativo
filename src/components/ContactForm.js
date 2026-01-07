import React, { useState } from 'react';
import '../styles/ContactForm.css';

function ContactForm() {
  const [formData, setFormData] = useState({
    nombre: '',
    correo: '',
    mensaje: '',
    pregunta: ''
  });

  const [enviado, setEnviado] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Formulario enviado:', formData);
    setEnviado(true);
    setTimeout(() => {
      setEnviado(false);
      setFormData({ nombre: '', correo: '', mensaje: '', pregunta: '' });
    }, 3000);
  };

  return (
    <section className="contact-section">
      <div className="contact-container">
        <h2>Contáctanos</h2>
        <p>¿Tienes preguntas o sugerencias? ¡Nos encantaría escucharte!</p>

        {enviado && (
          <div className="mensaje-exito">
            ✓ ¡Mensaje enviado con éxito! Te responderemos pronto.
          </div>
        )}

        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-group">
            <label htmlFor="nombre">Nombre *</label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              required
              placeholder="Tu nombre completo"
            />
          </div>

          <div className="form-group">
            <label htmlFor="correo">Correo Electrónico *</label>
            <input
              type="email"
              id="correo"
              name="correo"
              value={formData.correo}
              onChange={handleChange}
              required
              placeholder="tu@email.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="mensaje">Mensaje *</label>
            <textarea
              id="mensaje"
              name="mensaje"
              value={formData.mensaje}
              onChange={handleChange}
              required
              rows="5"
              placeholder="Escribe tu mensaje aquí..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="pregunta">¿Tienes más temas que sugerir?</label>
            <textarea
              id="pregunta"
              name="pregunta"
              value={formData.pregunta}
              onChange={handleChange}
              rows="3"
              placeholder="Comparte tus ideas de nuevos temas..."
            />
          </div>

          <button type="submit" className="submit-btn">
            Enviar Mensaje
          </button>
        </form>
      </div>
    </section>
  );
}

export default ContactForm;
