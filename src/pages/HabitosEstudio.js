import React from 'react';
import QuizHabitos from '../components/QuizHabitos';
import '../styles/HabitosEstudio.css';

function HabitosEstudio() {
  return (
    <div className="habitos-page">
      <div className="page-header">
        <h1>💛 Hábitos que Mejoran el Rendimiento Académico</h1>
        <p>
          En esta sección aprenderás cómo cuidar tu salud física y mental para
          estudiar mejor, sentirte más motivado y alcanzar tus objetivos
          académicos de manera equilibrada y constante.
        </p>
      </div>

      <div className="content-container">
        <section className="content-section">
          <h2>Construye Hábitos para el Éxito</h2>
          <div className="info-card intro-card">
            <p>
              Desarrollar buenos hábitos de estudio es clave para mejorar la
              concentración, el rendimiento académico y el bienestar general.
              Las rutinas saludables ayudan a aprender de forma más efectiva,
              reducir el estrés y mantener la motivación a lo largo del tiempo.
            </p>
          </div>
        </section>

        <section className="content-section habitos-categoria">
          <h2>🏃‍♂️ Hábitos Físicos</h2>
          <div className="habitos-grid">
            <div className="info-card">
              <h3>Ejercicio Regular</h3>
              <p>
                La actividad física regular mejora la circulación, la energía y
                la capacidad de concentración, ayudando al cerebro a funcionar
                mejor durante el estudio.
              </p>
              <p>
                Por ejemplo, caminar 30 minutos al día, practicar un deporte o
                realizar estiramientos cortos entre sesiones de estudio.
              </p>
            </div>
            <div className="info-card">
              <h3>Alimentación Balanceada</h3>
              <p>
                Una alimentación equilibrada proporciona los nutrientes que el
                cerebro necesita para mantener la atención, la memoria y el
                rendimiento académico.
              </p>
              <p>
                Consumir frutas, verduras, proteínas, beber suficiente agua y
                reducir el consumo de comida chatarra y bebidas azucaradas.
              </p>
            </div>
            <div className="info-card">
              <h3>Descanso Adecuado</h3>
              <p>
                Dormir bien es fundamental para consolidar la memoria, mejorar
                la atención y facilitar el aprendizaje diario.
              </p>
              <p>
                Dormir entre 7 y 9 horas, mantener horarios regulares y evitar
                el uso del celular o pantallas antes de dormir.
              </p>
            </div>
          </div>
        </section>

        <section className="content-section habitos-categoria">
          <h2>🧠 Hábitos Mentales</h2>
          <div className="habitos-grid">
            <div className="info-card">
              <h3>Mindfulness y Meditación</h3>
              <p>
                Estas prácticas ayudan a mejorar la atención, la calma mental y
                el enfoque durante el estudio.
              </p>
              <p>
                Respirar profundamente por unos minutos, cerrar los ojos o
                realizar pausas de relajación antes de comenzar a estudiar.
              </p>
            </div>
            <div className="info-card">
              <h3>Gestión del Estrés</h3>
              <p>
                Aprender a manejar el estrés permite rendir mejor en exámenes,
                tareas y actividades escolares.
              </p>
              <p>
                Organizar el tiempo, hacer pausas activas y conversar con
                personas de confianza cuando sea necesario.
              </p>
            </div>
            <div className="info-card">
              <h3>Pensamiento Positivo</h3>
              <p>
                Mantener una actitud positiva fortalece la motivación, la
                seguridad personal y la confianza en el aprendizaje.
              </p>
              <p>
                Reconocer los logros, aprender de los errores y evitar la
                autocrítica excesiva durante el proceso de estudio.
              </p>
            </div>
          </div>
        </section>

        <section className="content-section habitos-categoria">
          <h2>📅 Hábitos de Organización</h2>
          <div className="habitos-grid">
            <div className="info-card">
              <h3>Planificación del Tiempo</h3>
              <p>
                Organizar el tiempo permite cumplir con las tareas escolares sin
                presión y con mayor tranquilidad.
              </p>
              <p>
                Utilizar agendas, calendarios o aplicaciones para planificar el
                estudio diario y semanal.
              </p>
            </div>
            <div className="info-card">
              <h3>Espacio de Estudio</h3>
              <p>
                Contar con un espacio adecuado favorece la concentración y el
                aprovechamiento del tiempo de estudio.
              </p>
              <p>
                Tener un escritorio ordenado, buena iluminación y minimizar los
                distractores como ruidos o dispositivos innecesarios.
              </p>
            </div>
            <div className="info-card">
              <h3>Priorización de Tareas</h3>
              <p>
                Priorizar las actividades ayuda a enfocarse en lo más importante
                y evitar la procrastinación.
              </p>
              <p>
                Elaborar listas de tareas y comenzar por las más urgentes o las
                que requieren mayor concentración.
              </p>
            </div>
          </div>
        </section>

        <section className="content-section">
          <h2>📚 Técnicas de Estudio</h2>
          <div className="tecnicas-grid">
            <div className="info-card">
              <h3>Técnica Pomodoro</h3>
              <p>
                Es un método de estudio que combina periodos de concentración con
                descansos breves.
              </p>
              <p>
                Estudiar durante 25 minutos y descansar 5 minutos antes de
                iniciar un nuevo ciclo.
              </p>
            </div>
            <div className="info-card">
              <h3>Mapas Mentales</h3>
              <p>
                Permiten organizar la información de forma visual y creativa.
              </p>
              <p>
                Utilizar palabras clave, colores y dibujos para resumir y
                relacionar conceptos.
              </p>
            </div>
            <div className="info-card">
              <h3>Método Cornell</h3>
              <p>
                Técnica que ayuda a tomar apuntes claros y bien estructurados.
              </p>
              <p>
                Dividir la hoja en secciones para notas, ideas clave y un resumen
                final.
              </p>
            </div>
            <div className="info-card">
              <h3>Repetición Espaciada</h3>
              <p>
                Consiste en repasar la información en distintos momentos para
                mejorar la memoria a largo plazo.
              </p>
              <p>
                Repasar el contenido el mismo día, luego en unos días y
                nuevamente después de una semana.
              </p>
            </div>
            <div className="info-card">
              <h3>Estudio Activo</h3>
              <p>
                Implica participar de forma activa en el aprendizaje y no solo
                leer o memorizar.
              </p>
              <p>
                Hacer preguntas, explicar el tema en voz alta o resolver
                ejercicios prácticos.
              </p>
            </div>
            <div className="info-card">
              <h3>Autoevaluación</h3>
              <p>
                Permite identificar qué temas se dominan y cuáles necesitan más
                práctica.
              </p>
              <p>
                Realizar cuestionarios, resúmenes o pruebas de práctica para
                reforzar el aprendizaje.
              </p>
            </div>
          </div>
        </section>

        <section className="content-section quiz-section">
  <h2>🎯 Pon a Prueba tus Conocimientos</h2>
  <QuizHabitos />
</section>

        <section className="content-section multimedia-section">
          <h2>📹 Contenido Multimedia</h2>

          <div className="multimedia-grid">
            <div className="video-placeholder">
              <h3>YouTube 1</h3>
              <p>
                <a href="https://youtu.be/d2A5RssPJTo?si=TCsyFFvA3zaLLUxb" target="_blank" rel="noopener noreferrer">
                  Ver video en YouTube
                </a>
              </p>
            </div>

            <div className="video-placeholder">
              <h3>Reel 1</h3>
              <p>
                <a href="https://www.instagram.com/reel/DS5yTDfiWEFKSG16oDeTh8P8fev0TeH5GdLfwI0/?igsh=MW01NDBkZHBwd2hxbw==" target="_blank" rel="noopener noreferrer">
                  Ver Reel en Instagram
                </a>
              </p>
            </div>

            <div className="video-placeholder">
              <h3>Reel 2</h3>
              <p>
                <a href="https://www.instagram.com/reel/DS5ycfVCcU-e4rqblIzRmYpTXqgDWd1m3rmYCU0/?igsh=NDg2d2xibGdudzBv" target="_blank" rel="noopener noreferrer">
                  Ver Reel en Instagram
                </a>
              </p>
            </div>

            <div className="video-placeholder">
              <h3>TikTok 1</h3>
              <p>
                <a href="https://vt.tiktok.com/ZS52mk6mB/" target="_blank" rel="noopener noreferrer">
                  Ver video en TikTok
                </a>
              </p>
            </div>

            <div className="video-placeholder">
              <h3>TikTok 2</h3>
              <p>
                <a href="https://vt.tiktok.com/ZS52mrkb7/" target="_blank" rel="noopener noreferrer">
                  Ver video en TikTok
                </a>
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default HabitosEstudio;
