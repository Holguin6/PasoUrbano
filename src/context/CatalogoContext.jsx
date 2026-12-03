import { createContext, useContext, useState } from 'react'

const CatalogoContext = createContext(null)

export function CatalogoProvider({ children }) {
  const [categoriaAplicada, setCategoriaAplicada] = useState('Todas')
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('Todas')
  const [busqueda, setBusqueda] = useState('')
  const [busquedaAplicada, setBusquedaAplicada] = useState('')
  const [pagina, setPagina] = useState(0)

  function aplicarColeccion(categoria) {
    setCategoriaSeleccionada(categoria)
    setCategoriaAplicada(categoria)
    setBusqueda('')
    setBusquedaAplicada('')
    setPagina(0)
  }

  return (
    <CatalogoContext.Provider
      value={{
        categoriaAplicada,
        setCategoriaAplicada,
        categoriaSeleccionada,
        setCategoriaSeleccionada,
        busqueda,
        setBusqueda,
        busquedaAplicada,
        setBusquedaAplicada,
        pagina,
        setPagina,
        aplicarColeccion,
      }}
    >
      {children}
    </CatalogoContext.Provider>
  )
}

export function useCatalogo() {
  const context = useContext(CatalogoContext)
  if (!context) {
    throw new Error('useCatalogo debe usarse dentro de CatalogoProvider')
  }

  return context
}
