import './App.css'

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
              <span>Tecnologías y estudios</span>
            </li>
            <li>
              <span>Chat y contacto</span>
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
              <button type="button" disabled>
                Contactar
              </button>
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
          <p>
            Encuentra en nuestro catálogo opciones de calzado para acompañarte
            cómodamente en tu día a día.
          </p>
        </section>
      </main>
    </>
  )
}

export default App
