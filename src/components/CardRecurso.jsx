import IconeRecurso from './IconeRecurso'

/** Card de um recurso da solução (filho de <Solucao />). */
export default function CardRecurso({ icone, titulo, texto }) {
  return (
    <article className="card card--recurso">
      <span className="card__icone">
        <IconeRecurso nome={icone} />
      </span>
      <h3 className="card__titulo">{titulo}</h3>
      <p className="card__texto">{texto}</p>
    </article>
  )
}
