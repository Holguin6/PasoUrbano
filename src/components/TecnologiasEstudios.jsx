import reactLogo from '../assets/react.svg'
import viteLogo from '../assets/vite.svg'

function TecnologiasEstudios() {
  return (
    <section
      className="technology-studies"
      id="tecnologias-estudios"
      aria-labelledby="technology-studies-title"
    >
      <h2 id="technology-studies-title">Tecnologías y estudios</h2>
      <p className="section-intro">
        Herramientas utilizadas para crear y orientar el proyecto Paso Urbano.
      </p>

      <div className="technology-grid">
        <article className="technology-card">
          <img className="technology-icon" src={reactLogo} alt="React" />
          <h3>React</h3>
          <p>
            Se usa para construir la interfaz mediante componentes
            reutilizables.
          </p>
        </article>
        <article className="technology-card">
          <svg
            className="technology-icon javascript-icon"
            role="img"
            aria-labelledby="javascript-icon-title"
            viewBox="0 0 64 64"
          >
            <title id="javascript-icon-title">JavaScript</title>
            <rect width="64" height="64" rx="8" fill="#f7df1e" />
            <text
              x="32"
              y="43"
              fill="#323330"
              fontSize="24"
              fontWeight="700"
              textAnchor="middle"
            >
              JS
            </text>
          </svg>
          <h3>JavaScript</h3>
          <p>
            Se utiliza para definir la lógica y el comportamiento de la página.
          </p>
        </article>
        <article className="technology-card">
          <img className="technology-icon" src={viteLogo} alt="Vite" />
          <h3>Vite</h3>
          <p>
            Se usa como herramienta de desarrollo y compilación del proyecto.
          </p>
        </article>
      </div>

      <section className="ai-tools" aria-labelledby="ai-tools-title">
        <h3 id="ai-tools-title">Herramientas de IA</h3>
        <div className="ai-tools-grid">
          <article>
            <h4>ChatGPT</h4>
            <p>Se usó para orientar el proyecto.</p>
          </article>
          <article>
            <h4>GitHub Copilot</h4>
            <p>Se usó para editar el código.</p>
          </article>
        </div>
      </section>

      <div className="resume-grid">
        <section className="resume-block" aria-labelledby="studies-title">
          <h3 id="studies-title">Estudios y certificaciones</h3>
          <p className="pending-label">Información pendiente de confirmar.</p>
        </section>

        <section className="resume-block" aria-labelledby="experience-title">
          <h3 id="experience-title">Experiencias laborales</h3>
          <ol className="experience-timeline">
            {[1, 2, 3].map((experience) => (
              <li key={experience}>
                <h4>Experiencia {experience}</h4>
                <p className="pending-label">Lugar y detalles pendientes.</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </section>
  )
}

export default TecnologiasEstudios
