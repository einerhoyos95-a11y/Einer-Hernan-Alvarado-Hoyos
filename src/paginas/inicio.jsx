import Tarjeta from '../componentes/Tarjeta'
import { tecnologias } from '../data/tecnologias'

function Inicio() {
  const programa = 'Análisis y Desarrollo de Software'
  

  return (
    <>
      <h2>Bienvenidos al programa {programa}</h2>
      
      <p>Estas son las tecnologías que vamos a trabajar:</p>
      <section className="tarjetas">
        {tecnologias.map((tec) => (
          <Tarjeta
            key={tec.id}
            icono={tec.icono}
            titulo={tec.titulo}
            descripcion={tec.descripcion}
            horas={tec.horas}
            destacada={tec.destacada}
          />
        ))}
      </section>
    </>
  )
}

export default Inicio