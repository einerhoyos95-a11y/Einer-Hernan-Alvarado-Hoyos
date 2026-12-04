import { NavLink } from 'react-router'
import { opcionesMenu } from '../data/menu'

function Sidebar() {
  return (
    <aside className="sidebar">
      <h3 className="sidebar-titulo">Menú</h3>
      <nav>
        <ul className="sidebar-menu">
          {opcionesMenu.map((opcion) => (
            <li key={opcion.id}>
              <NavLink to={opcion.url}>
                {opcion.icono} {opcion.texto}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <p className="sidebar-pie">{opcionesMenu.length} opciones · Ficha ADSO</p>
    </aside>
  )
}

export default Sidebar