import React, { useState } from 'react';
import '../styles/Quiz.css';

const quizDataHabitos = [
  {
    id: 1,
    pregunta: "¿Cuántas horas de sueño se recomiendan para un adulto?",
    opciones: [
      "4-5 horas",
      "5-6 horas",
      "7-9 horas",
      "10-12 horas"
    ],
    respuestaCorrecta: 2,
    explicacion: "Los adultos necesitan entre 7 y 9 horas de sueño para consolidar la memoria y mantener un buen rendimiento académico."
  },
  {
    id: 2,
    pregunta: "¿Qué es la Técnica Pomodoro?",
    opciones: [
      "Una técnica de respiración",
      "Estudiar 25 min y descansar 5 min",
      "Un tipo de dieta",
      "Estudiar toda la noche antes del examen"
    ],
    respuestaCorrecta: 1,
    explicacion: "La Técnica Pomodoro consiste en estudiar durante 25 minutos seguidos y luego descansar 5 minutos, repitiendo el ciclo."
  },
  {
    id: 3,
    pregunta: "¿Cuál es un beneficio del ejercicio regular para el estudio?",
    opciones: [
      "Reduce la energía",
      "Mejora la concentración y memoria",
      "Causa más estrés",
      "Dificulta el aprendizaje"
    ],
    respuestaCorrecta: 1,
    explicacion: "El ejercicio regular mejora la circulación sanguínea al cerebro, aumentando la concentración, la memoria y el rendimiento académico."
  },
  {
    id: 4,
    pregunta: "¿Qué significa 'mindfulness'?",
    opciones: [
      "Pensar en muchas cosas a la vez",
      "Atención plena en el momento presente",
      "Olvidar los problemas",
      "Evitar estudiar"
    ],
    respuestaCorrecta: 1,
    explicacion: "Mindfulness es la práctica de prestar atención plena al momento presente, lo que ayuda a reducir el estrés y mejorar la concentración."
  },
  {
    id: 5,
    pregunta: "¿Cuál es la mejor forma de tomar apuntes según el Método Cornell?",
    opciones: [
      "Escribir todo lo que dice el profesor",
      "Dividir la hoja en secciones: notas, ideas clave y resumen",
      "Solo escuchar sin escribir",
      "Grabar la clase y no tomar apuntes"
    ],
    respuestaCorrecta: 1,
    explicacion: "El Método Cornell divide la página en tres secciones: una para notas, otra para ideas clave y una tercera para el resumen, facilitando el repaso."
  },
  {
    id: 6,
    pregunta: "¿Qué tipo de alimentos mejoran el rendimiento cerebral?",
    opciones: [
      "Comida rápida y refrescos",
      "Dulces y chocolates",
      "Frutas, verduras y proteínas",
      "Solo café"
    ],
    respuestaCorrecta: 2,
    explicacion: "Una dieta balanceada con frutas, verduras y proteínas proporciona los nutrientes que el cerebro necesita para funcionar óptimamente."
  },
  {
    id: 7,
    pregunta: "¿Qué es la 'repetición espaciada'?",
    opciones: [
      "Estudiar todo el mismo día",
      "Repasar el contenido en intervalos crecientes de tiempo",
      "Estudiar solo una vez",
      "Memorizar sin entender"
    ],
    respuestaCorrecta: 1,
    explicacion: "La repetición espaciada consiste en repasar el material en intervalos de tiempo cada vez mayores, lo que mejora la retención a largo plazo."
  }
];

function QuizHabitos() {
  const [preguntaActual, setPreguntaActual] = useState(0);
  const [respuestas, setRespuestas] = useState([]);
  const [mostrarResultado, setMostrarResultado] = useState(false);
  const [seleccionada, setSeleccionada] = useState(null);
  const [mostrarExplicacion, setMostrarExplicacion] = useState(false);
  const [quizIniciado, setQuizIniciado] = useState(false);

  const pregunta = quizDataHabitos[preguntaActual];
  const totalPreguntas = quizDataHabitos.length;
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
            <h2>💛 Quiz de Hábitos de Estudio</h2>
            <p>Evalúa tus conocimientos sobre hábitos saludables y técnicas de estudio</p>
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

export default QuizHabitos;
