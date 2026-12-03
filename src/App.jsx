import './App.css'
import TecnologiasEstudios from './components/TecnologiasEstudios'
import ChatContacto from './components/ChatContacto'
import Catalogo from './components/Catalogo'
import PropuestaValor from './components/PropuestaValor'
import { CatalogoProvider } from './context/CatalogoContext'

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
              <a href="#catalogo">Catálogo</a>
            </li>
            <li>
              <a href="#tecnologias-estudios">Tecnologías y estudios</a>
            </li>
            <li>
              <a href="#chat-contacto">Chat y contacto</a>
            </li>
            <li>
              <a href="#propuesta-valor">Propuesta de valor</a>
            </li>
          </ul>
        </nav>
      </header>

      <main>
        <CatalogoProvider>
          <section className="banner" id="banner" aria-labelledby="banner-title">
            <div className="banner-content">
              <h1 id="banner-title">Paso Urbano</h1>
              <p>Explora nuestro calzado casual y deportivo.</p>
              <div className="banner-actions">
                <a className="catalog-link" href="#catalogo">
                  Ver catálogo
                </a>
                <a className="contact-link" href="#chat-contacto">
                  Contactar
                </a>
              </div>
            </div>
            <img
              className="banner-image"
              src="/banner-paso-urbano.png"
              alt="Calzado casual y deportivo en tonos crema y morado"
            />
          </section>

          <Catalogo />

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
                  Valeria Ríos, tras trabajar en ventas y catálogos digitales,
                  decidió crear una marca que ayudara a elegir calzado según su
                  uso diario.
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
          <PropuestaValor />
        </CatalogoProvider>
      </main>

      <footer className="site-footer">
        <strong>Paso Urbano</strong>
        <p>Calzado casual y deportivo para acompañar tu día.</p>
      </footer>
    </>
  )
}

export default App
