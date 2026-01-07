import React, { useState } from 'react';
import '../styles/Quiz.css';

const quizData = [
  {
    id: 1,
    pregunta: "¿Cuál es el objetivo principal de las Metodologías Ágiles?",
    opciones: [
      "Documentar todo exhaustivamente",
      "Adaptarse rápidamente a los cambios",
      "Seguir un plan rígido",
      "Trabajar de forma individual"
    ],
    respuestaCorrecta: 1,
    explicacion: "Las metodologías ágiles priorizan la flexibilidad y adaptación rápida a cambios sobre seguir un plan estricto."
  },
  {
    id: 2,
    pregunta: "¿Qué caracteriza a Kanban?",
    opciones: [
      "Sprints de 2 semanas",
      "Tablero visual con columnas de flujo",
      "Programación extrema",
      "Roles muy definidos"
    ],
    respuestaCorrecta: 1,
    explicacion: "Kanban se caracteriza por usar un tablero visual que muestra el flujo de trabajo con columnas como 'Por hacer', 'En proceso' y 'Hecho'."
  },
  {
    id: 3,
    pregunta: "¿Cuánto dura típicamente un Sprint en Scrum?",
    opciones: [
      "1 día",
      "1 semana",
      "1-4 semanas",
      "6 meses"
    ],
    respuestaCorrecta: 2,
    explicacion: "Un Sprint en Scrum suele durar entre 1 y 4 semanas, siendo 2 semanas lo más común."
  },
  {
    id: 4,
    pregunta: "¿Qué rol en Scrum es responsable de maximizar el valor del producto?",
    opciones: [
      "Scrum Master",
      "Product Owner",
      "Equipo de Desarrollo",
      "Cliente"
    ],
    respuestaCorrecta: 1,
    explicacion: "El Product Owner es el responsable de maximizar el valor del producto y gestionar el Product Backlog."
  },
  {
    id: 5,
    pregunta: "¿Qué práctica es fundamental en XP (Extreme Programming)?",
    opciones: [
      "Reuniones diarias de 4 horas",
      "Programación en parejas",
      "Documentación extensa",
      "Trabajo individual"
    ],
    respuestaCorrecta: 1,
    explicacion: "La programación en parejas (pair programming) es una práctica fundamental en XP que mejora la calidad del código."
  },
  {
    id: 6,
    pregunta: "¿Qué es un Product Backlog en Scrum?",
    opciones: [
      "Un error en el código",
      "Una lista priorizada de tareas",
      "El equipo de desarrollo",
      "Una reunión diaria"
    ],
    respuestaCorrecta: 1,
    explicacion: "El Product Backlog es una lista ordenada y priorizada de todas las funcionalidades, mejoras y correcciones necesarias para el producto."
  },
  {
    id: 7,
    pregunta: "¿Cuál es el objetivo de la Daily Standup?",
    opciones: [
      "Reportar al jefe",
      "Sincronizar al equipo y detectar impedimentos",
      "Planificar el mes",
      "Evaluar el desempeño individual"
    ],
    respuestaCorrecta: 1,
    explicacion: "La Daily Standup sirve para sincronizar al equipo diariamente, compartir avances y detectar impedimentos rápidamente."
  },
  {
    id: 8,
    pregunta: "¿Qué metodología NO tiene roles definidos?",
    opciones: [
      "Scrum",
      "XP",
      "Kanban",
      "Todas tienen roles"
    ],
    respuestaCorrecta: 2,
    explicacion: "Kanban no define roles específicos, lo que permite mayor flexibilidad en la organización del equipo."
  }
];

function Quiz() {
  const [preguntaActual, setPreguntaActual] = useState(0);
  const [respuestas, setRespuestas] = useState([]);
  const [mostrarResultado, setMostrarResultado] = useState(false);
  const [seleccionada, setSeleccionada] = useState(null);
  const [mostrarExplicacion, setMostrarExplicacion] = useState(false);
  const [quizIniciado, setQuizIniciado] = useState(false);

  const pregunta = quizData[preguntaActual];
  const totalPreguntas = quizData.length;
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
            <h2>🎯 Quiz de Metodologías Ágiles</h2>
            <p>Pon a prueba tus conocimientos con {totalPreguntas} preguntas</p>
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

export default Quiz;
