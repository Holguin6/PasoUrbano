import { useState } from 'react'
import { useCatalogo } from '../context/CatalogoContext'

const colecciones = [
  {
    nombre: 'Casual',
    descripcion:
      'Estilos versátiles para acompañarte en tus recorridos y planes de cada día.',
    imagen: '/coleccion-casual.png',
    textoAlternativo:
      'Tenis crema, zapatos casuales morados y mocasines café sobre una plataforma',
  },
  {
    nombre: 'Deportivo',
    descripcion:
      'Calzado pensado para moverte con soporte y comodidad durante tu actividad.',
    imagen: '/coleccion-deportivo.png',
    textoAlternativo:
      'Zapatillas deportivas violeta y negras sobre plataformas iluminadas',
  },
]

function PropuestaValor() {
  const [indiceColeccion, setIndiceColeccion] = useState(0)
  const { aplicarColeccion } = useCatalogo()
  const coleccionActual = colecciones[indiceColeccion]

  function mostrarAnterior() {
    setIndiceColeccion(
      (indiceActual) =>
        (indiceActual - 1 + colecciones.length) % colecciones.length,
    )
  }

  function mostrarSiguiente() {
    setIndiceColeccion(
      (indiceActual) => (indiceActual + 1) % colecciones.length,
    )
  }

  function verColeccion() {
    aplicarColeccion(coleccionActual.nombre)

    if (window.location.hash === '#catalogo') {
      document
        .getElementById('catalogo')
        ?.scrollIntoView({ behavior: 'smooth' })
      return
    }

    window.location.hash = '#catalogo'
  }

  return (
    <section
      className="value-proposition"
      id="propuesta-valor"
      aria-labelledby="value-proposition-title"
    >
      <h2 id="value-proposition-title">Propuesta de valor</h2>

      <section
        className="value-collection-section"
        aria-labelledby="value-collection-title"
      >
        <h3 id="value-collection-title">Colecciones para cada paso</h3>
        <div className="value-collection-slide" aria-live="polite">
          <div className="value-collection-copy">
            <p className="value-collection-label">
              Colección {indiceColeccion + 1} de {colecciones.length}
            </p>
            <h4>{coleccionActual.nombre}</h4>
            <p>{coleccionActual.descripcion}</p>
          </div>
          <img
            className="value-collection-image"
            src={coleccionActual.imagen}
            alt={coleccionActual.textoAlternativo}
          />
        </div>
        <div className="value-collection-controls">
          <button type="button" onClick={mostrarAnterior}>
            Anterior
          </button>
          <span aria-hidden="true">
            {indiceColeccion + 1} / {colecciones.length}
          </span>
          <button type="button" onClick={mostrarSiguiente}>
            Siguiente
          </button>
          <button
            className="value-show-collection"
            type="button"
            onClick={verColeccion}
          >
            Ver esta colección
          </button>
        </div>
      </section>

      <section
        className="value-guide-section"
        aria-labelledby="value-guide-title"
      >
        <h3 id="value-guide-title">Una guía para elegir tu calzado</h3>
        <p className="value-guide-intro">
          Piensa en el uso que le darás y revisa estos puntos antes de elegir:
        </p>
        <div className="value-guide-grid">
          <article>
            <h4>Para el uso diario</h4>
            <ul>
              <li>
                <strong>Ajuste:</strong> elige una talla que sujete el pie sin
                apretarlo.
              </li>
              <li>
                <strong>Comodidad:</strong> busca una plantilla y una suela
                adecuadas para caminar por varias horas.
              </li>
              <li>
                <strong>Material:</strong> prefiere materiales resistentes y
                fáciles de cuidar para el uso frecuente.
              </li>
            </ul>
          </article>
          <article>
            <h4>Para actividades deportivas</h4>
            <ul>
              <li>
                <strong>Ajuste:</strong> asegúrate de que el talón quede firme y
                los dedos tengan espacio para moverse.
              </li>
              <li>
                <strong>Comodidad:</strong> considera el soporte y la
                amortiguación según la actividad.
              </li>
              <li>
                <strong>Material:</strong> elige telas transpirables y una suela
                con tracción apropiada.
              </li>
            </ul>
          </article>
        </div>
      </section>
    </section>
  )
}

export default PropuestaValor
