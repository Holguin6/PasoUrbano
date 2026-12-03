import { useEffect, useRef, useState } from 'react'
import productos from '../data/productos'
import TarjetaProducto from './TarjetaProducto'

const productosPorPagina = 10

function Catalogo() {
  const [pagina, setPagina] = useState(0)
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('Todas')
  const [busqueda, setBusqueda] = useState('')
  const [filtrosAplicados, setFiltrosAplicados] = useState({
    categoria: 'Todas',
    busqueda: '',
  })
  const [productoSeleccionado, setProductoSeleccionado] = useState(null)
  const botonDetalleRef = useRef(null)
  const botonCerrarRef = useRef(null)

  const productosFiltrados = productos.filter((producto) => {
    const coincideCategoria =
      filtrosAplicados.categoria === 'Todas' ||
      producto.categoria === filtrosAplicados.categoria
    const coincideBusqueda = producto.nombre
      .toLocaleLowerCase('es')
      .includes(filtrosAplicados.busqueda.trim().toLocaleLowerCase('es'))

    return coincideCategoria && coincideBusqueda
  })
  const totalPaginas = Math.ceil(
    productosFiltrados.length / productosPorPagina,
  )
  const productosVisibles = productosFiltrados.slice(
    pagina * productosPorPagina,
    (pagina + 1) * productosPorPagina,
  )

  useEffect(() => {
    if (!productoSeleccionado) {
      botonDetalleRef.current?.focus()
      return undefined
    }

    botonCerrarRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setProductoSeleccionado(null)
      } else if (event.key === 'Tab') {
        event.preventDefault()
        botonCerrarRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [productoSeleccionado])

  function aplicarFiltros(event) {
    event.preventDefault()
    setFiltrosAplicados({
      categoria: categoriaSeleccionada,
      busqueda,
    })
    setPagina(0)
  }

  function limpiarFiltros() {
    setCategoriaSeleccionada('Todas')
    setBusqueda('')
    setFiltrosAplicados({ categoria: 'Todas', busqueda: '' })
    setPagina(0)
  }

  function cerrarDetalle() {
    setProductoSeleccionado(null)
  }

  return (
    <section
      className="catalog-section"
      id="catalogo"
      aria-labelledby="catalog-title"
    >
      <h2 id="catalog-title">Catálogo</h2>
      <p className="catalog-intro">
        Encuentra tu próximo par entre nuestros estilos casuales y deportivos.
      </p>
      <form className="catalog-filters" onSubmit={aplicarFiltros}>
        <div className="catalog-filter-field">
          <label htmlFor="catalog-category">Categoría</label>
          <select
            id="catalog-category"
            value={categoriaSeleccionada}
            onChange={(event) => setCategoriaSeleccionada(event.target.value)}
          >
            <option value="Todas">Todas</option>
            <option value="Casual">Casual</option>
            <option value="Deportivo">Deportivo</option>
          </select>
        </div>
        <div className="catalog-filter-field">
          <label htmlFor="catalog-search">Buscar por nombre</label>
          <input
            id="catalog-search"
            type="search"
            value={busqueda}
            onChange={(event) => setBusqueda(event.target.value)}
          />
        </div>
        <div className="catalog-filter-actions">
          <button className="catalog-filter-submit" type="submit">
            Filtrar
          </button>
          <button type="button" onClick={limpiarFiltros}>
            Limpiar filtros
          </button>
        </div>
      </form>

      {productosFiltrados.length === 0 ? (
        <p className="catalog-empty-state" role="status">
          No se encontraron productos con los filtros seleccionados.
        </p>
      ) : (
        <>
          <div className="product-grid">
            {productosVisibles.map((producto) => (
              <TarjetaProducto
                key={producto.id}
                producto={producto}
                onViewDetail={(productoActual, boton) => {
                  botonDetalleRef.current = boton
                  setProductoSeleccionado(productoActual)
                }}
              />
            ))}
          </div>
          <nav
            className="catalog-pagination"
            aria-label="Paginación del catálogo"
          >
            <button
              type="button"
              onClick={() => setPagina((paginaActual) => paginaActual - 1)}
              disabled={pagina === 0}
            >
              Anterior
            </button>
            <span aria-live="polite">
              Página {pagina + 1} de {totalPaginas}
            </span>
            <button
              type="button"
              onClick={() => setPagina((paginaActual) => paginaActual + 1)}
              disabled={pagina === totalPaginas - 1}
            >
              Siguiente
            </button>
          </nav>
        </>
      )}

      {productoSeleccionado && (
        <>
          <button
            className="product-detail-backdrop"
            type="button"
            aria-label="Cerrar detalle del producto"
            onClick={cerrarDetalle}
          />
          <aside
            className="product-detail-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-detail-title"
          >
            <button
              ref={botonCerrarRef}
              className="product-detail-close"
              type="button"
              onClick={cerrarDetalle}
            >
              Cerrar
            </button>
            <h3 id="product-detail-title">Detalle del producto</h3>
            <img
              className="product-detail-image"
              src={productoSeleccionado.imagen}
              alt={productoSeleccionado.nombre}
            />
            <dl className="product-detail-list">
              <div>
                <dt>Nombre</dt>
                <dd>{productoSeleccionado.nombre}</dd>
              </div>
              <div>
                <dt>Categoría</dt>
                <dd>{productoSeleccionado.categoria}</dd>
              </div>
              <div>
                <dt>Precio</dt>
                <dd>
                  {new Intl.NumberFormat('es-CO', {
                    style: 'currency',
                    currency: 'COP',
                    maximumFractionDigits: 0,
                  }).format(productoSeleccionado.precio)}
                </dd>
              </div>
              <div>
                <dt>Disponibilidad</dt>
                <dd>{productoSeleccionado.disponibilidad}</dd>
              </div>
              <div>
                <dt>Tallas</dt>
                <dd>{productoSeleccionado.tallas.join(', ')}</dd>
              </div>
              <div>
                <dt>Color</dt>
                <dd>{productoSeleccionado.color}</dd>
              </div>
              <div>
                <dt>Material</dt>
                <dd>{productoSeleccionado.material}</dd>
              </div>
            </dl>
          </aside>
        </>
      )}
    </section>
  )
}

export default Catalogo
