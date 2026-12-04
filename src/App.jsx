import { Route, Routes } from 'react-router'
import Encabezado from './componentes/Encabezado'
import Sidebar from './componentes/Sidebar'
import PiePagina from './componentes/PiePagina'
import Inicio from './paginas/inicio.jsx'
import Perfil from './paginas/perfil.jsx'
import Tecnologias from './paginas/tecnologias.jsx'
import Recursos from './paginas/recursos.jsx'
import Contacto from './paginas/contacto.jsx'
import Configuracion from './paginas/configuracion.jsx'
import Calendario from './paginas/calendario.jsx'
import NoEncontrada from './paginas/noEncontrada.jsx'
import fotoperfil from'./imagenes/perfil.jpg'
import './App.css'

function App() {

  const usuario ={
    nombre:'Einer Hernan Alvarado Hoyos',
    rol: 'Aprendiz ADSO',
    foto: fotoperfil,
  }
  

  return (
    <div className='layout'>
      <Encabezado usuario={usuario}/>
      <Sidebar usuario={usuario}/>

      <main className='contenido'>
        <Routes>
          <Route path='/' element={<Inicio/>}/>
          <Route path='/perfil' element={<Perfil/>}/>
          <Route path='/tecnologias' element={<Tecnologias/>}/>
          <Route path='/recursos' element={<Recursos/>}/>
          <Route path='/contacto' element={<Contacto/>}/>
          <Route path='/configuracion' element={<Configuracion/>}/>
          <Route path='/calendario' element={<Calendario/>}/>
          <Route path='*' element={<NoEncontrada/>}/>
        </Routes>
      </main>
      <PiePagina />
    </div>
  )
}

export default App