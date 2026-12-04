import { Link } from 'react-router'

function NoEncontrada() {
  return (
    <section className="pagina pagina-error">
      <h2>404 · Página no encontrada</h2>
      <p>La dirección que escribiste no existe.</p>
      <Link to="/">⬅️ Volver al inicio</Link>
      <p title="¡Te pillé leyendo el título!">Pásame el café y nadie saldrá herido.</p>
      <p>Estado del código: <mark>funcionando por pura fe</mark>.</p>
      <Link to="/recursos"> ir a recursos</Link>
    </section>
  )
}

export default NoEncontrada