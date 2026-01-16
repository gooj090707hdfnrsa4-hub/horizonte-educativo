import React from 'react';
import Quiz from '../components/Quiz';
import '../styles/MetodologiasAgiles.css';

function MetodologiasAgiles() {
  return (
    <div className="metodologias-page">
      <div className="page-header">
        <h1>👥 Metodologías Ágiles</h1>
        <p>
          Esta sección está diseñada para ayudar a los estudiantes a comprender cómo
          trabajar en equipo de forma organizada, colaborativa y responsable,
          aplicando metodologías modernas para desarrollar proyectos exitosos.
        </p>
      </div>

      <div className="content-container">
        <section className="content-section">
          <h2>Metodologías Ágiles vs. Tradicionales</h2>
          <div className="info-card">
            <h3>¿Qué son las Metodologías Ágiles?</h3>
            <p>
              Son enfoques de trabajo que permiten desarrollar proyectos de manera
              flexible y progresiva. Se centran en la colaboración del equipo,
              la entrega constante de avances y la adaptación a los cambios durante
              todo el proceso de aprendizaje.
            </p>
          </div>
          <div className="info-card">
            <h3>¿Para qué se usan?</h3>
            <p>
              Se utilizan para organizar y gestionar proyectos educativos y
              tecnológicos, mejorando la comunicación, la planificación de tareas
              y la calidad del resultado final.
            </p>
          </div>
          <div className="info-card">
            <h3>Ejemplos Prácticos</h3>
            <p>
              Desarrollo de páginas web por etapas, creación de aplicaciones con
              mejoras semanales y trabajos en equipo donde se asignan tareas y se
              revisan los avances de forma constante.
            </p>
          </div>
        </section>

        <section className="content-section metodologia-detalle">
          <h2>📋 Kanban</h2>
          <div className="metodologia-grid">
            <div className="info-card">
              <h3>Estructura</h3>
              <p>
                Se basa en un tablero visual dividido en columnas como "Por hacer",
                "En proceso" y "Hecho", donde las tareas se mueven según su estado
                de avance.
              </p>
            </div>
            <div className="info-card">
              <h3>Roles Definidos</h3>
              <p>
                No cuenta con roles estrictos, lo que permite que todos los
                integrantes del equipo participen y colaboren activamente.
              </p>
            </div>
            <div className="info-card">
              <h3>Gestión Visual</h3>
              <p>
                Utiliza tableros visuales con tarjetas que representan tareas,
                facilitando el seguimiento y la organización del trabajo.
              </p>
            </div>
            <div className="info-card">
              <h3>Enfoque Principal</h3>
              <p>
                Mejorar el flujo de trabajo y evitar la acumulación de tareas para
                aumentar la eficiencia del equipo.
              </p>
            </div>
            <div className="info-card">
              <h3>¿Para qué es ideal?</h3>
              <p>
                Es ideal para equipos educativos con tareas continuas o proyectos
                que presentan cambios frecuentes.
              </p>
            </div>
          </div>
        </section>

        <section className="content-section metodologia-detalle">
          <h2>🏃 Scrum</h2>
          <div className="metodologia-grid">
            <div className="info-card">
              <h3>Estructura</h3>
              <p>
                Trabaja en ciclos cortos llamados Sprints, que duran entre una y
                cuatro semanas, en los que se entrega una parte funcional del
                proyecto.
              </p>
            </div>
            <div className="info-card">
              <h3>Roles Definidos</h3>
              <p>
                Incluye roles como Scrum Master, Product Owner y Equipo de
                Desarrollo, cada uno con responsabilidades claras.
              </p>
            </div>
            <div className="info-card">
              <h3>Gestión Visual</h3>
              <p>
                Utiliza tableros Scrum y listas de tareas como el Product Backlog
                y el Sprint Backlog para organizar el trabajo.
              </p>
            </div>
            <div className="info-card">
              <h3>Enfoque Principal</h3>
              <p>
                Fomentar el trabajo en equipo, las entregas rápidas y la mejora
                continua del proyecto.
              </p>
            </div>
            <div className="info-card">
              <h3>¿Para qué es ideal?</h3>
              <p>
                Es ideal para proyectos educativos grandes con objetivos claros
                y equipos bien organizados.
              </p>
            </div>
          </div>
        </section>

        <section className="content-section metodologia-detalle">
          <h2>⚡ XP (Extreme Programming)</h2>
          <div className="metodologia-grid">
            <div className="info-card">
              <h3>Estructura</h3>
              <p>
                Se basa en ciclos muy cortos de desarrollo con entregas frecuentes
                y retroalimentación constante.
              </p>
            </div>
            <div className="info-card">
              <h3>Roles Definidos</h3>
              <p>
                Incluye programadores, cliente, tester y coach, aunque algunos
                roles pueden combinarse según el equipo.
              </p>
            </div>
            <div className="info-card">
              <h3>Gestión Visual</h3>
              <p>
                Utiliza historias de usuario, tarjetas y pruebas automáticas para
                dar seguimiento al progreso.
              </p>
            </div>
            <div className="info-card">
              <h3>Enfoque Principal</h3>
              <p>
                Prioriza la calidad del software, la comunicación constante y la
                adaptación a los cambios.
              </p>
            </div>
            <div className="info-card">
              <h3>¿Para qué es ideal?</h3>
              <p>
                Ideal para proyectos con requisitos cambiantes y necesidad de
                alta calidad técnica.
              </p>
            </div>
          </div>
        </section>

        <section className="content-section">
  <h2>🌐 GitHub, Hosting y Dominio</h2>
  <div className="info-card">
    <h3>GitHub</h3>
    <h4>¿Qué es?</h4>
    <p>
      GitHub es una plataforma en línea que permite almacenar, gestionar y compartir
      código fuente de manera segura. Utiliza un sistema de control de versiones
      llamado Git, que registra cada cambio realizado en un proyecto.
    </p>
    <h4>¿Para qué sirve?</h4>
    <p>
      Sirve para organizar proyectos de programación, trabajar en equipo y llevar un
      control detallado de los cambios realizados en el código.
    </p>
    <h4>¿Cómo lo puedes usar?</h4>
    <p>
      Puedes usar GitHub creando un repositorio donde subas tus proyectos, tareas
      escolares o aplicaciones web. También es muy útil para colaborar con otras
      personas y mostrar tu trabajo como portafolio profesional.
    </p>
    <h4>Ejemplos</h4>
    <p>
      Repositorios de proyectos personales, trabajos grupales, aplicaciones web y
      portafolios de desarrolladores.
    </p>
  </div>

  <div className="info-card">
    <h3>Hosting</h3>
    <h4>¿Qué es?</h4>
    <p>
      El hosting es un servicio que proporciona un espacio en un servidor para
      almacenar los archivos de una página web y permitir que esté disponible en
      internet.
    </p>
    <h4>¿Para qué sirve?</h4>
    <p>
      Permite que un sitio web pueda ser visitado por cualquier usuario desde cualquier
      dispositivo con conexión a internet.
    </p>
    <h4>¿Cómo lo puedes usar?</h4>
    <p>
      Puedes usar un servicio de hosting para publicar tus proyectos una vez que los
      hayas terminado. Por ejemplo, después de crear una página web, puedes subirla a
      un hosting para compartirla con otras personas o mostrarla como parte de tu
      aprendizaje.
    </p>
    <h4>Hosting gratis y de pago</h4>
    <p>
      Existen hostings gratuitos y de pago porque cada uno está pensado para diferentes
      necesidades. Los hostings gratuitos son ideales para aprender, practicar y
      publicar proyectos pequeños, mientras que los hostings de pago ofrecen más
      recursos y estabilidad para proyectos profesionales.
    </p>
    <p>
      El hosting gratuito suele tener limitaciones como menos espacio, menor velocidad,
      dominio compartido o publicidad. En cambio, el hosting de pago ofrece mayor
      rendimiento, soporte técnico, mayor seguridad y la posibilidad de usar un
      dominio propio.
    </p>
    <h4>Ejemplos</h4>
    <p>
      Hosting gratuito: GitHub Pages, Netlify y Vercel.  
      Hosting de pago: servicios profesionales para tiendas en línea, empresas y
      aplicaciones con muchos usuarios.
    </p>
  </div>

  <div className="info-card">
    <h3>Dominio</h3>
    <h4>¿Qué es?</h4>
    <p>
      Un dominio es el nombre único que identifica a una página web en internet y
      funciona como la dirección que los usuarios escriben en el navegador.
    </p>
    <h4>¿Para qué sirve?</h4>
    <p>
      Facilita el acceso a un sitio web y permite que sea fácil de recordar, además de
      ayudar a construir una identidad digital.
    </p>
    <h4>¿Cómo lo puedes usar?</h4>
    <p>
      Puedes usar un dominio para personalizar tu sitio web. Por ejemplo, puedes
      registrar un dominio con tu nombre o el nombre de tu proyecto y conectarlo al
      hosting para que tu página se vea más profesional.
    </p>
    <h4>Dominios gratis y de pago</h4>
    <p>
      Los dominios existen en versión gratuita y de pago porque no todos los proyectos
      requieren una inversión económica. Los dominios gratuitos suelen usarse para
      pruebas, aprendizaje o proyectos temporales.
    </p>
    <p>
      Un dominio gratuito generalmente incluye el nombre de la plataforma (por
      ejemplo, tusitio.plataforma.com). En cambio, los dominios de pago permiten un
      nombre completamente personalizado, mayor credibilidad y control total sobre
      el sitio.
    </p>
    <h4>Ejemplos</h4>
    <p>
      Dominio gratuito: miproyecto.github.io  
      Dominio de pago: mipaginaweb.com, miportafolio.dev
    </p>
  </div>
</section>

<section className="content-section">
  <h2>📊 Diagramas de Flujo</h2>
  <div className="info-card">
    <h3>¿Qué son?</h3>
    <p>
      Los diagramas de flujo son representaciones visuales que muestran los pasos de un
      proceso o algoritmo de forma clara y ordenada.
    </p>
  </div>
  <div className="info-card">
    <h3>¿Para qué sirven?</h3>
    <p>
      Sirven para comprender cómo funciona un proceso, planear soluciones y organizar
      la lógica antes de programar.
    </p>
  </div>
  <div className="info-card">
    <h3>¿Cómo lo puedes usar?</h3>
    <p>
      Puedes usar diagramas de flujo para planear un programa antes de escribir el
      código, identificar decisiones y evitar errores en la lógica.
    </p>
  </div>.
          <div className="info-card">
            <h3>Ejemplos Visuales</h3>
            <p>
              Diagramas de inicio de sesión, procesos de compra o resolución de
              problemas paso a paso.
            </p>

            <div className="diagram-example">
              <h4>Ejemplo: Flujo de estudio y resolución</h4>
              <img
                src="/diagrama-estudio.png"
                alt="Diagrama de flujo de estudio y resolución de problemas"
                width="300"
                style={{ border: '1px solid #ccc', borderRadius: '4px', marginTop: '10px' }}
              />
            </div>
          </div>
        </section>

        <section className="content-section quiz-section">
          <h2>🎯 Pon a Prueba tus Conocimientos</h2>
          <Quiz />
        </section>

        <section className="content-section multimedia-section">
  <h2>📹 Contenido Multimedia</h2>
  <div className="multimedia-grid">
    
    {/* YouTube 1 */}
    <div className="video-placeholder">
      <h3>YouTube 1</h3>
      <div className="video-container">
        <iframe
          width="100%"
          height="315"
          src="https://www.youtube.com/embed/d9tCEZZzezc"
          title="Video de YouTube sobre Metodologías Ágiles"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
      <p>
        <a 
          href="https://youtu.be/d9tCEZZzezc?feature=shared" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          Ver video en YouTube
        </a>
      </p>
    </div>

    {/* Reel 1 */}
    <div className="video-placeholder">
      <h3>Reel 1</h3>
      <div className="video-container">
        <iframe
          src="https://www.instagram.com/reel/DSeU06mjXkb/embed"
          width="100%"
          height="500"
          frameBorder="0"
          scrolling="no"
          allowFullScreen
          title="Instagram Reel 1 sobre Metodologías Ágiles"
        ></iframe>
      </div>
      <p>
        <a 
          href="https://www.instagram.com/reel/DSeU06mjXkb/" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          Ver Reel en Instagram
        </a>
      </p>
    </div>

    {/* Reel 2 */}
    <div className="video-placeholder">
      <h3>Reel 2</h3>
      <div className="video-container">
        <iframe
          src="https://www.instagram.com/reel/DSeR61JDUMw/embed"
          width="100%"
          height="500"
          frameBorder="0"
          scrolling="no"
          allowFullScreen
          title="Instagram Reel 2 sobre Metodologías Ágiles"
        ></iframe>
      </div>
      <p>
        <a 
          href="https://www.instagram.com/reel/DSeR61JDUMw/" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          Ver Reel en Instagram
        </a>
      </p>
    </div>

    {/* Reel 3 */}
    <div className="video-placeholder">
      <h3>Reel 3</h3>
      <div className="video-container">
        <iframe
          src="https://www.instagram.com/reel/DS1abVwDbRjoJiQwV9sszTYTc2ernJUgciecL00/embed"
          width="100%"
          height="500"
          frameBorder="0"
          scrolling="no"
          allowFullScreen
          title="Instagram Reel 3 sobre Metodologías Ágiles"
        ></iframe>
      </div>
      <p>
        <a 
          href="https://www.instagram.com/reel/DS1abVwDbRjoJiQwV9sszTYTc2ernJUgciecL00/" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          Ver Reel en Instagram
        </a>
      </p>
    </div>

    {/* TikTok 1 */}
    <div className="video-placeholder">
      <h3>TikTok 1</h3>
      <div className="video-container">
        <blockquote 
          className="tiktok-embed" 
          cite="https://www.tiktok.com/@usuario/video/ID1"
          data-video-id="ID1"
          style={{maxWidth: '100%', minWidth: '325px'}}
        >
          <section>
            <a 
              target="_blank" 
              rel="noopener noreferrer"
              href="https://vt.tiktok.com/ZSPq81jNa/"
            >
              Ver en TikTok
            </a>
          </section>
        </blockquote>
      </div>
      <p>
        <a 
          href="https://vt.tiktok.com/ZSPq81jNa/" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          Ver video en TikTok
        </a>
      </p>
    </div>

    {/* TikTok 2 */}
    <div className="video-placeholder">
      <h3>TikTok 2</h3>
      <div className="video-container">
        <blockquote 
          className="tiktok-embed" 
          cite="https://www.tiktok.com/@usuario/video/ID2"
          data-video-id="ID2"
          style={{maxWidth: '100%', minWidth: '325px'}}
        >
          <section>
            <a 
              target="_blank" 
              rel="noopener noreferrer"
              href="https://vt.tiktok.com/ZSPq81F2k/"
            >
              Ver en TikTok
            </a>
          </section>
        </blockquote>
      </div>
      <p>
        <a 
          href="https://vt.tiktok.com/ZSPq81F2k/" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          Ver video en TikTok
        </a>
      </p>
    </div>

    {/* TikTok 3 */}
    <div className="video-placeholder">
      <h3>TikTok 3</h3>
      <div className="video-container">
        <blockquote 
          className="tiktok-embed" 
          cite="https://www.tiktok.com/@usuario/video/ID3"
          data-video-id="ID3"
          style={{maxWidth: '100%', minWidth: '325px'}}
        >
          <section>
            <a 
              target="_blank" 
              rel="noopener noreferrer"
              href="https://vt.tiktok.com/ZSPqRvJqE/"
            >
              Ver en TikTok
            </a>
          </section>
        </blockquote>
      </div>
      <p>
        <a 
          href="https://vt.tiktok.com/ZSPqRvJqE/" 
          target="_blank" 
          rel="noopener noreferrer"
        >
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

export default MetodologiasAgiles;
