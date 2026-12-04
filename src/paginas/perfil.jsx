import Presentacion from '../componentes/Presentacion'
import fotousuario from '../imagenes/foto.jpg'

function Perfil() {
  const informacionPersonal = {
    nombre: 'Mi nombre es: Einer Hernan Alvarado Hoyos',
    barrio: 'Vivo en: Indianapolis',
    correo: 'Mi correo es: einerhoyos95@gmail.com',
    telefono: 'Mi telefono es: 300716278',
    rol: 'Soy aprendiz SENA',
    foto: fotousuario,
  }

  return <Presentacion informacionPersonal={informacionPersonal}/>
}

export default Perfil