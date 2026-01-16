import React from 'react';
import QuizFrameworks from '../components/QuizFrameworks';
import '../styles/FrameworksWeb.css';

function FrameworksWeb() {
  return (
    <div className="frameworks-page">
      <div className="page-header">
        <h1>💻 Frameworks y Fundamentos Web</h1>
        <p>
          En esta sección aprenderás los fundamentos esenciales del desarrollo web,
          comprendiendo qué son los frameworks, por qué se utilizan y para qué sirven.
          El objetivo es que entiendas cómo se construyen los sitios web modernos
          de forma ordenada, eficiente y profesional.
        </p>
      </div>

      <div className="content-container">
        <section className="content-section">
          <h2>¿Qué es un Framework?</h2>
          <div className="info-card">
            <h3>Definición</h3>
            <p>
              Un framework es una estructura de trabajo que ofrece herramientas,
              reglas y componentes ya preparados para desarrollar aplicaciones
              y sitios web. Funciona como una base que guía al programador y evita
              comenzar desde cero.
            </p>
          </div>
          <div className="info-card">
            <h3>¿Para qué sirve?</h3>
            <p>
              Sirve para ahorrar tiempo, mantener el código organizado y reducir
              errores. Además, ayuda a trabajar en equipo y a seguir buenas
              prácticas de programación, facilitando la creación de proyectos
              más grandes y complejos.
            </p>
          </div>
          <div className="info-card">
            <h3>Historia de los Frameworks y del Internet</h3>
            <p>
              El internet nació como un proyecto de comunicación en los años 60 y
              evolucionó con la creación de la web en 1989. Con el aumento de sitios
              web y aplicaciones, los frameworks surgieron como una solución para
              organizar mejor el código y acelerar el desarrollo.
            </p>
          </div>
        </section>

        <section className="content-section tech-section">
          <h2>🌐 HTML</h2>
          <div className="tech-intro">
            <h3>Definición del Concepto</h3>
            <p>
              HTML es el lenguaje base de la web. Se encarga de definir la estructura
              de una página, indicando qué contenido aparece y cómo se organiza.
            </p>
          </div>
          
          <div className="tech-grid">
            <div className="info-card">
              <h3>¿Qué es HTML?</h3>
              <p>
                HTML (HyperText Markup Language) es un lenguaje de marcado que permite
                crear la estructura de una página web utilizando etiquetas.
              </p>
            </div>
            <div className="info-card">
              <h3>¿Para qué sirve?</h3>
              <p>
                Sirve para mostrar contenido como textos, imágenes, enlaces, botones
                y listas. Sin HTML, una página web no tendría estructura.
              </p>
            </div>
            <div className="info-card">
              <h3>Historia</h3>
              <p>
                HTML fue creado en 1991 por Tim Berners-Lee y se convirtió en el
                lenguaje principal de la World Wide Web.
              </p>
            </div>
            <div className="info-card">
              <h3>Principales Etiquetas</h3>
              <p>Algunas etiquetas importantes y su función:</p>
              <ul>
                <li><code>&lt;div&gt;</code>: organiza el contenido.</li>
                <li><code>&lt;section&gt;</code>: define secciones dentro de la página.</li>
                <li><code>&lt;h1&gt;</code> a <code>&lt;h6&gt;</code>: definen títulos y subtítulos.</li>
                <li><code>&lt;p&gt;</code>: crea párrafos.</li>
                <li><code>&lt;a&gt;</code>: crea enlaces.</li>
                <li><code>&lt;img&gt;</code>: inserta imágenes.</li>
                <li><code>&lt;header&gt;</code>: define la cabecera de la página o sección.</li>
                <li><code>&lt;footer&gt;</code>: define el pie de página.</li>
              </ul>
            </div>
            <div className="info-card">
              <h3>Definición de Estructura</h3>
              <p>
                Un archivo HTML se compone de <code>html</code>, <code>head</code> y <code>body</code>. El <code>head</code> contiene información general y el <code>body</code> todo lo que el usuario ve.
              </p>
            </div>
            <div className="info-card">
              <h3>Llamadas de Funciones</h3>
              <p>
                HTML puede ejecutar funciones de JavaScript mediante eventos como
                <code>onclick</code>, <code>onsubmit</code> u <code>onload</code>, por ejemplo al presionar un botón.
              </p>
            </div>
            <div className="info-card">
              <h3>Variables Globales y Locales</h3>
              <p>
                En JavaScript, las variables globales funcionan en todo el archivo,
                mientras que las locales solo dentro de funciones específicas.
              </p>
            </div>
            <div className="info-card">
              <h3>Parámetros y Funciones</h3>
              <p>
                Las funciones reciben parámetros para realizar acciones diferentes,
                como calcular datos o mostrar información personalizada.
              </p>
            </div>
          </div>
        </section>

        <section className="content-section tech-section">
          <h2>🐍 Python</h2>
          <div className="tech-intro">
            <h3>Definición del Concepto</h3>
            <p>
              Python es un lenguaje de programación sencillo, potente y fácil de
              aprender, ideal para iniciar en el mundo de la programación.
            </p>
          </div>
          
          <div className="tech-grid">
            <div className="info-card">
              <h3>¿Qué es Python?</h3>
              <p>
                Python es un lenguaje interpretado que permite escribir programas
                claros y fáciles de entender.
              </p>
            </div>
            <div className="info-card">
              <h3>¿Para qué sirve?</h3>
              <p>
                Se utiliza para crear sitios web, automatizar tareas, analizar datos,
                desarrollar videojuegos y trabajar con inteligencia artificial.
              </p>
            </div>
            <div className="info-card">
              <h3>Historia</h3>
              <p>
                Python fue creado en 1991 por Guido van Rossum con la idea de ser
                simple, legible y eficiente.
              </p>
            </div>
            <div className="info-card">
              <h3>Principales Funciones/Elementos Sintácticos</h3>
              <ul>
                <li><code>print()</code>: muestra información.</li>
                <li><code>input()</code>: recibe datos del usuario.</li>
                <li><code>if / else</code>: decisiones condicionales.</li>
                <li><code>for / while</code>: bucles o repeticiones de acciones.</li>
                <li><code>def</code>: define funciones.</li>
              </ul>
            </div>
            <div className="info-card">
              <h3>Estructura</h3>
              <p>
                Python usa indentación para organizar el código, lo que ayuda a
                mantenerlo limpio y fácil de leer.
              </p>
            </div>
            <div className="info-card">
              <h3>Variables Globales y Locales</h3>
              <p>
                Las variables globales funcionan en todo el programa y las locales
                solo dentro de funciones específicas.
              </p>
            </div>
            <div className="info-card">
              <h3>Parámetros y Funciones</h3>
              <p>
                Las funciones reciben parámetros para procesar información, como
                realizar cálculos o mostrar resultados.
              </p>
            </div>
          </div>
        </section>

        <section className="content-section tech-section">
          <h2>🎨 CSS</h2>
          <div className="tech-intro">
            <h3>Definición del Concepto</h3>
            <p>
              CSS es el lenguaje que se utiliza para dar estilo y diseño visual a
              las páginas web, haciendo que se vean atractivas y ordenadas.
            </p>
          </div>
          
          <div className="tech-grid">
            <div className="info-card">
              <h3>¿Qué es CSS?</h3>
              <p>
                CSS controla cómo se ven los elementos HTML, definiendo colores,
                tamaños, posiciones y distribución del contenido.
              </p>
            </div>
            <div className="info-card">
              <h3>¿Para qué sirve?</h3>
              <p>
                Sirve para mejorar la apariencia visual, crear diseños modernos
                y adaptar el sitio a celulares, tablets y computadoras.
              </p>
            </div>
            <div className="info-card">
              <h3>Historia</h3>
              <p>
                CSS fue creado en 1996 para separar el contenido del diseño visual,
                facilitando el mantenimiento de las páginas web.
              </p>
            </div>
            <div className="info-card">
              <h3>Principales Reglas/Propiedades</h3>
              <ul>
                <li><code>color</code>: define el color del texto.</li>
                <li><code>background</code>: controla el color o imagen de fondo.</li>
                <li><code>margin</code>: crea espacio exterior entre elementos.</li>
                <li><code>padding</code>: crea espacio interno dentro de un elemento.</li>
                <li><code>display</code>: define cómo se muestra un elemento en pantalla.</li>
                <li><code>flex</code>: organiza elementos en filas o columnas.</li>
                <li><code>grid</code>: crea diseños en forma de cuadrícula.</li>
                <li><code>width</code> y <code>height</code>: controlan el ancho y alto de los elementos.</li>
              </ul>
            </div>
            <div className="info-card">
              <h3>Estructura</h3>
              <p>
                CSS se compone de un selector que indica qué elemento se va a
                modificar, una propiedad y un valor que define el estilo.
              </p>
            </div>
            <div className="info-card">
              <h3>Variables/Clases/Selectores</h3>
              <ul>
                <li><code>.clase</code>: aplica estilos a varios elementos.</li>
                <li><code>#id</code>: aplica estilos a un elemento específico.</li>
                <li>Variables CSS: reutilizan colores y tamaños fácilmente.</li>
              </ul>
            </div>
            <div className="info-card">
              <h3>Llamadas y Organización del Estilo</h3>
              <p>
                Los estilos se escriben en archivos externos CSS y se enlazan al
                HTML para mantener el diseño ordenado y reutilizable.
              </p>
            </div>
          </div>
        </section>

        <section className="content-section quiz-section">
  <h2>🎯 Pon a Prueba tus Conocimientos</h2>
  <QuizFrameworks />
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
          src="https://www.youtube.com/embed/xs-PzoANybU"
          title="Video de YouTube sobre Frameworks Web"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
      <p>
        <a 
          href="https://youtu.be/xs-PzoANybU?si=mbjucG3QqlQF0fzB"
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
          src="https://www.instagram.com/reel/DS1bbbMjYBCXAPQeey1bEoEwu9HgQqVrMdAEhg0/embed"
          width="100%"
          height="500"
          frameBorder="0"
          scrolling="no"
          allowFullScreen
          title="Instagram Reel 1 sobre Frameworks Web"
        ></iframe>
      </div>
      <p>
        <a 
          href="https://www.instagram.com/reel/DS1bbbMjYBCXAPQeey1bEoEwu9HgQqVrMdAEhg0/"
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
          src="https://www.instagram.com/reel/DS1c1-SDckp3F4NffTzM43y03u-fNbSxbnJTu80/embed"
          width="100%"
          height="500"
          frameBorder="0"
          scrolling="no"
          allowFullScreen
          title="Instagram Reel 2 sobre Frameworks Web"
        ></iframe>
      </div>
      <p>
        <a 
          href="https://www.instagram.com/reel/DS1c1-SDckp3F4NffTzM43y03u-fNbSxbnJTu80/"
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
              href="https://vt.tiktok.com/ZS58KP2ah/"
            >
              Ver en TikTok
            </a>
          </section>
        </blockquote>
      </div>
      <p>
        <a 
          href="https://vt.tiktok.com/ZS58KP2ah/"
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
              href="https://vt.tiktok.com/ZS58KQg7f/"
            >
              Ver en TikTok
            </a>
          </section>
        </blockquote>
      </div>
      <p>
        <a 
          href="https://vt.tiktok.com/ZS58KQg7f/"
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

export default FrameworksWeb;
