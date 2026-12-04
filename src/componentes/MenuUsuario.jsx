import { Link } from "react-router"
function MenuUsuario({usuario}) {
  return (
    <div className='menu-usuario'>
      <button type='button' className='menu-usuario-boton'>
        <img src={usuario.foto} alt={`Foto de ${usuario.nombre}`} className='avatar' />

        <span className='menu-usuario-datos'>
          <span className='menu-usuario-correo'>{usuario.correo}</span>
          <span className='menu-usuario-nombre'>{usuario.nombre}</span>
          <span className='menu-usuario-rol'>{usuario.rol}</span>
        </span> 

        <span className='flecha'>⬇️</span>
      </button>

      <ul className="menu-desplegable">
        <li><Link to="/perfil">👤 Mi perfil</Link></li>
        <li><Link to="/configuracion">⚙️ Configuración</Link></li>
        <li className="separador"></li>
        <li><Link to="/" className="cerrar-sesion">🚪 Cerrar sesión</Link></li>
      </ul>
    </div>
  )
}

export default MenuUsuario