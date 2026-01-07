import React, { useState } from 'react';
import '../styles/Quiz.css';

const quizDataFrameworks = [
  {
    id: 1,
    pregunta: "¿Qué significa HTML?",
    opciones: [
      "HyperText Markup Language",
      "High Tech Modern Language",
      "Home Tool Markup Language",
      "Hyperlinks and Text Markup Language"
    ],
    respuestaCorrecta: 0,
    explicacion: "HTML significa HyperText Markup Language, el lenguaje estándar para crear páginas web."
  },
  {
    id: 2,
    pregunta: "¿Para qué se utiliza CSS?",
    opciones: [
      "Para programar lógica",
      "Para dar estilo y diseño visual",
      "Para crear bases de datos",
      "Para gestionar servidores"
    ],
    respuestaCorrecta: 1,
    explicacion: "CSS (Cascading Style Sheets) se utiliza para controlar el diseño visual y la presentación de las páginas web."
  },
  {
    id: 3,
    pregunta: "¿Cuál de estos NO es un framework de JavaScript?",
    opciones: [
      "React",
      "Vue",
      "Angular",
      "Django"
    ],
    respuestaCorrecta: 3,
    explicacion: "Django es un framework de Python, no de JavaScript. React, Vue y Angular son frameworks/librerías de JavaScript."
  },
  {
    id: 4,
    pregunta: "¿Qué lenguaje de programación es conocido por su simplicidad y legibilidad?",
    opciones: [
      "C++",
      "Java",
      "Python",
      "Assembly"
    ],
    respuestaCorrecta: 2,
    explicacion: "Python es conocido por su sintaxis clara y legible, lo que lo hace ideal para principiantes."
  },
  {
    id: 5,
    pregunta: "¿Qué propiedad CSS se usa para cambiar el color de fondo?",
    opciones: [
      "color",
      "background-color",
      "bg-color",
      "fondo"
    ],
    respuestaCorrecta: 1,
    explicacion: "La propiedad 'background-color' se utiliza para definir el color de fondo de un elemento."
  },
  {
    id: 6,
    pregunta: "¿Qué etiqueta HTML se usa para crear un enlace?",
    opciones: [
      "<link>",
      "<a>",
      "<href>",
      "<url>"
    ],
    respuestaCorrecta: 1,
    explicacion: "La etiqueta <a> (anchor) se utiliza para crear hipervínculos en HTML."
  }
];

function QuizFrameworks() {
  const [preguntaActual, setPreguntaActual] = useState(0);
  const [respuestas, setRespuestas] = useState([]);
  const [mostrarResultado, setMostrarResultado] = useState(false);
  const [seleccionada, setSeleccionada] = useState(null);
  const [mostrarExplicacion, setMostrarExplicacion] = useState(false);
  const [quizIniciado, setQuizIniciado] = useState(false);

  const pregunta = quizDataFrameworks[preguntaActual];
  const totalPreguntas = quizDataFrameworks.length;
  const progreso = ((preguntaActual) / totalPreguntas) * 100;

  const iniciarQuiz = () => {
    setQuizIniciado(true);
    setRespuestas([]);
    setPreguntaActual(0);
    setMostrarResultado(false);
  };

  const manejarSeleccion = (indice) => {
    if (mostrarExplicacion) return;
    setSeleccionada(indice);
  };

  const confirmarRespuesta = () => {
    if (seleccionada === null) return;

    const esCorrecta = seleccionada === pregunta.respuestaCorrecta;
    setRespuestas([...respuestas, {
      preguntaId: pregunta.id,
      seleccionada,
      correcta: pregunta.respuestaCorrecta,
      esCorrecta
    }]);
    setMostrarExplicacion(true);
  };

  const siguientePregunta = () => {
    if (preguntaActual < totalPreguntas - 1) {
      setPreguntaActual(preguntaActual + 1);
      setSeleccionada(null);
      setMostrarExplicacion(false);
    } else {
      setMostrarResultado(true);
    }
  };

  const reiniciarQuiz = () => {
    setPreguntaActual(0);
    setRespuestas([]);
    setMostrarResultado(false);
    setSeleccionada(null);
    setMostrarExplicacion(false);
    setQuizIniciado(false);
  };

  const calcularPuntuacion = () => {
    const correctas = respuestas.filter(r => r.esCorrecta).length;
    return {
      correctas,
      total: respuestas.length,
      porcentaje: Math.round((correctas / respuestas.length) * 100)
    };
  };

  const obtenerMensaje = (porcentaje) => {
    if (porcentaje >= 90) return { texto: "¡Excelente! 🌟", emoji: "🏆", color: "#4CAF50" };
    if (porcentaje >= 70) return { texto: "¡Muy bien! 👏", emoji: "🎉", color: "#2196F3" };
    if (porcentaje >= 50) return { texto: "¡Bien hecho! 👍", emoji: "💪", color: "#FF9800" };
    return { texto: "Sigue practicando 📚", emoji: "💡", color: "#F44336" };
  };

  if (!quizIniciado) {
    return (
      <div className="quiz-container">
        <div className="quiz-inicio">
          <div className="quiz-inicio-content">
            <h2>💻 Quiz de Frameworks Web</h2>
            <p>Evalúa tus conocimientos sobre HTML, CSS y Python</p>
            <div className="quiz-info">
              <div className="info-item">
                <span className="info-icon">📝</span>
                <span>{totalPreguntas} Preguntas</span>
              </div>
              <div className="info-item">
                <span className="info-icon">⏱️</span>
                <span>Sin límite de tiempo</span>
              </div>
              <div className="info-item">
                <span className="info-icon">💯</span>
                <span>Feedback inmediato</span>
              </div>
            </div>
            <button onClick={iniciarQuiz} className="btn-iniciar">
              Comenzar Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (mostrarResultado) {
    const puntuacion = calcularPuntuacion();
    const mensaje = obtenerMensaje(puntuacion.porcentaje);

    return (
      <div className="quiz-container">
        <div className="quiz-resultado">
          <div className="resultado-header">
            <div className="resultado-emoji">{mensaje.emoji}</div>
            <h2>{mensaje.texto}</h2>
            <div className="resultado-puntuacion" style={{ color: mensaje.color }}>
              {puntuacion.correctas} / {puntuacion.total}
            </div>
            <div className="resultado-porcentaje">
              {puntuacion.porcentaje}% Correcto
            </div>
          </div>

          <div className="resultado-stats">
            <div className="stat-item">
              <span className="stat-valor" style={{ color: "#4CAF50" }}>
                {puntuacion.correctas}
              </span>
              <span className="stat-label">Correctas</span>
            </div>
            <div className="stat-item">
              <span className="stat-valor" style={{ color: "#F44336" }}>
                {puntuacion.total - puntuacion.correctas}
              </span>
              <span className="stat-label">Incorrectas</span>
            </div>
            <div className="stat-item">
              <span className="stat-valor" style={{ color: "#2196F3" }}>
                {puntuacion.total}
              </span>
              <span className="stat-label">Total</span>
            </div>
          </div>

          <div className="resultado-acciones">
            <button onClick={reiniciarQuiz} className="btn-reintentar">
              🔄 Intentar de nuevo
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <div className="quiz-progreso">
          <div className="progreso-texto">
            Pregunta {preguntaActual + 1} de {totalPreguntas}
          </div>
          <div className="progreso-barra">
            <div className="progreso-fill" style={{ width: `${progreso}%` }}></div>
          </div>
        </div>
      </div>

      <div className="quiz-contenido">
        <div className="pregunta-card">
          <h3 className="pregunta-texto">{pregunta.pregunta}</h3>

          <div className="opciones-container">
            {pregunta.opciones.map((opcion, indice) => {
              const esSeleccionada = seleccionada === indice;
              const esCorrecta = indice === pregunta.respuestaCorrecta;
              
              let claseOpcion = "opcion";
              if (mostrarExplicacion) {
                if (esCorrecta) claseOpcion += " correcta";
                else if (esSeleccionada && !esCorrecta) claseOpcion += " incorrecta";
              } else if (esSeleccionada) {
                claseOpcion += " seleccionada";
              }

              return (
                <button
                  key={indice}
                  className={claseOpcion}
                  onClick={() => manejarSeleccion(indice)}
                  disabled={mostrarExplicacion}
                >
                  <span className="opcion-letra">{String.fromCharCode(65 + indice)}</span>
                  <span className="opcion-texto">{opcion}</span>
                  {mostrarExplicacion && esCorrecta && <span className="opcion-icon">✓</span>}
                  {mostrarExplicacion && esSeleccionada && !esCorrecta && <span className="opcion-icon">✗</span>}
                </button>
              );
            })}
          </div>

          {mostrarExplicacion && (
            <div className="explicacion">
              <div className="explicacion-icon">
                {respuestas[respuestas.length - 1].esCorrecta ? "✅" : "ℹ️"}
              </div>
              <div className="explicacion-texto">{pregunta.explicacion}</div>
            </div>
          )}

          <div className="quiz-acciones">
            {!mostrarExplicacion ? (
              <button
                onClick={confirmarRespuesta}
                className="btn-confirmar"
                disabled={seleccionada === null}
              >
                Confirmar Respuesta
              </button>
            ) : (
              <button onClick={siguientePregunta} className="btn-siguiente">
                {preguntaActual < totalPreguntas - 1 ? "Siguiente Pregunta →" : "Ver Resultados 🎉"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuizFrameworks;
