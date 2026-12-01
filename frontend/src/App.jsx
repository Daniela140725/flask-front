
import { useState, useEffect } from 'react'

function App() {
  let [productos, setProductos] = useState([])
  let [producto, setProducto] = useState({
    proCodigo: '',
    proNombre: '',
    proPrecio: '',
    proCategoria: ''
  })
  let [idProducto, setIdProducto] = useState(null)

  let url = 'http://127.0.0.1:5000/api/v1/productos/'

  useEffect(() => {
    consultarProductos()
  }, [])

  function consultarProductos() {
    fetch(url)
      .then(res => res.json())
      .then(datos => setProductos(datos.Productos))
  }

  function guardarProducto(e) {
    e.preventDefault()

    fetch(idProducto ? url + idProducto : url, {
      method: idProducto ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(producto)
    })
      .then(res => res.json())
      .then(datos => {
        alert(datos.mensaje)
        limpiar()
        consultarProductos()
      })
  }

  function seleccionarProducto(p) {
    setIdProducto(p.idProducto)
    setProducto({
      proCodigo: p.proCodigo,
      proNombre: p.proNombre,
      proPrecio: p.proPrecio,
      proCategoria: p.proCategoria
    })
  }

  function eliminarProducto(id) {
    if (confirm('¿Eliminar producto?')) {
      fetch(url + id, { method: 'DELETE' })
        .then(res => res.json())
        .then(datos => {
          alert(datos.mensaje)
          consultarProductos()
        })
    }
  }

  function limpiar() {
    setIdProducto(null)
    setProducto({
      proCodigo: '',
      proNombre: '',
      proPrecio: '',
      proCategoria: ''
    })
  }

  return (
    <div>
      <h1>Gestión de Productos</h1>

      <form onSubmit={guardarProducto}>
        <input placeholder="Código" value={producto.proCodigo}
          onChange={e => setProducto({...producto, proCodigo: e.target.value})} required />

        <input placeholder="Nombre" value={producto.proNombre}
          onChange={e => setProducto({...producto, proNombre: e.target.value})} required />

        <input type="number" placeholder="Precio" value={producto.proPrecio}
          onChange={e => setProducto({...producto, proPrecio: e.target.value})} required />

        <input placeholder="Categoría" value={producto.proCategoria}
          onChange={e => setProducto({...producto, proCategoria: e.target.value})} required />

        <button type="submit">{idProducto ? 'Actualizar' : 'Guardar'}</button>
        <button type="button" onClick={limpiar}>Limpiar</button>
      </form>

      <h2>Productos</h2>

      <button onClick={consultarProductos}>Consultar</button>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th><th>Código</th><th>Nombre</th>
            <th>Precio</th><th>Categoría</th><th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.map(p => (
            <tr key={p.idProducto}>
              <td>{p.idProducto}</td>
              <td>{p.proCodigo}</td>
              <td>{p.proNombre}</td>
              <td>{p.proPrecio}</td>
              <td>{p.proCategoria}</td>
              <td>
                <button onClick={() => seleccionarProducto(p)}>Editar</button>
                <button onClick={() => eliminarProducto(p.idProducto)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default App
