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
        Perfil de Valeria Ríos, fundadora de Paso Urbano. Personaje ficticio
        creado para este proyecto académico. Herramientas utilizadas para crear
        y orientar el proyecto Paso Urbano.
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
          <h3 id="studies-title">Formación</h3>
          <ul>
            <li>Tecnología en Gestión Comercial (2019–2021).</li>
            <li>Curso de Comercio Electrónico y Marketing Digital (2022).</li>
          </ul>
        </section>

        <section className="resume-block" aria-labelledby="experience-title">
          <h3 id="experience-title">Experiencia laboral</h3>
          <ol className="experience-timeline">
            <li>
              <h4>2021–2022 | Asesora de ventas en una tienda de calzado</h4>
              <p>
                Orientaba a clientes sobre tallas, materiales y tipos de
                calzado.
              </p>
            </li>
            <li>
              <h4>
                2023–2024 | Coordinadora de catálogos digitales en una tienda de
                moda
              </h4>
              <p>Organizaba fichas de productos, fotografías y categorías.</p>
            </li>
            <li>
              <h4>2025–actualidad | Fundadora de Paso Urbano</h4>
              <p>
                Define las colecciones y la información que ayuda a los clientes
                a comparar el calzado.
              </p>
            </li>
          </ol>
        </section>
      </div>
    </section>
  )
}

export default TecnologiasEstudios
