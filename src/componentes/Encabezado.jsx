import { Link } from 'react-router'
import MenuUsuario from './MenuUsuario'

function Encabezado({ usuario }) {
  return (
    <header className="encabezado">
      <Link to="/" className="encabezado-marca">
        <span className="encabezado-logo">⚛️</span>
        <h1>Mi Dashboard</h1>
      </Link>
      <MenuUsuario usuario={usuario} />
    </header>
  )
}

export default Encabezado