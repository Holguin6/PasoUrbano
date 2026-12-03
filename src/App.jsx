import './App.css'
import TecnologiasEstudios from './components/TecnologiasEstudios'
import ChatContacto from './components/ChatContacto'

function App() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#banner">
          Paso Urbano
        </a>
        <nav aria-label="Navegación principal">
          <ul className="site-nav">
            <li>
              <a href="#banner">Inicio</a>
            </li>
            <li>
              <span>Catálogo</span>
            </li>
            <li>
              <a href="#tecnologias-estudios">Tecnologías y estudios</a>
            </li>
            <li>
              <a href="#chat-contacto">Chat y contacto</a>
            </li>
            <li>
              <span>Propuesta de valor</span>
            </li>
          </ul>
        </nav>
      </header>

      <main>
        <section className="banner" id="banner" aria-labelledby="banner-title">
          <div className="banner-content">
            <h1 id="banner-title">Paso Urbano</h1>
            <p>Explora nuestro calzado casual y deportivo.</p>
            <div className="banner-actions">
              <button type="button" disabled>
                Ver catálogo
              </button>
              <a className="contact-link" href="#chat-contacto">
                Contactar
              </a>
            </div>
          </div>
          <div
            className="banner-image-placeholder"
            role="img"
            aria-label="Espacio reservado para la imagen del banner"
          >
            <span>Imagen del banner</span>
          </div>
        </section>

        <section className="about" aria-labelledby="about-title">
          <h2 id="about-title">Sobre Paso Urbano</h2>
          <div className="biography-grid">
            <article>
              <h3>Origen de la marca</h3>
              <p>
                En esta historia ficticia, Paso Urbano comienza como una idea
                para reunir calzado casual y deportivo en un solo lugar.
              </p>
            </article>
            <article>
              <h3>Motivación de la fundadora</h3>
              <p>
                En este ejemplo ficticio, la fundadora imaginó una guía
                sencilla para descubrir opciones cómodas para cada día.
              </p>
            </article>
            <article>
              <h3>Propósito del catálogo</h3>
              <p>
                El catálogo busca presentar estilos variados y facilitar la
                exploración de calzado que acompañe cada paso.
              </p>
            </article>
          </div>
        </section>

        <section className="social" aria-labelledby="social-title">
          <h2 id="social-title">Encuéntranos en redes</h2>
          {/* Agregar aquí los enlaces confirmados de Instagram y Facebook. */}
          <ul className="social-list">
            <li>Instagram</li>
            <li>Facebook</li>
          </ul>
        </section>

        <TecnologiasEstudios />
        <ChatContacto />
      </main>

      <footer className="site-footer">
        <strong>Paso Urbano</strong>
        <p>Calzado casual y deportivo para acompañar tu día.</p>
      </footer>
    </>
  )
}

export default App
