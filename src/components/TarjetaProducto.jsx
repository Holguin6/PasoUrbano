function TarjetaProducto({ producto, onViewDetail }) {
  const { imagen, nombre, categoria, precio, disponibilidad } = producto
  const precioFormateado = new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(precio)

  return (
    <article className="product-card">
      <img className="product-card-image" src={imagen} alt={nombre} />
      <div className="product-card-content">
        <p className="product-card-category">{categoria}</p>
        <h3>{nombre}</h3>
        <p className="product-card-price">{precioFormateado}</p>
        <p
          className={`product-card-availability ${
            disponibilidad === 'Disponible' ? 'is-available' : 'is-unavailable'
          }`}
        >
          {disponibilidad}
        </p>
        <button
          className="product-detail-button"
          type="button"
          onClick={(event) => onViewDetail(producto, event.currentTarget)}
        >
          Ver detalle
        </button>
      </div>
    </article>
  )
}

export default TarjetaProducto
