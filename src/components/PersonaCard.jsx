/** Ficha de uma persona (filho de <PublicoAlvo />). */
export default function PersonaCard({ nome, papel, dor, ganho }) {
  return (
    <article className="card card--persona">
      <h3 className="card__titulo">{nome}</h3>
      <p className="card__papel">{papel}</p>

      <dl className="persona__linhas">
        <dt>Onde trava</dt>
        <dd>{dor}</dd>
        <dt>O que muda</dt>
        <dd>{ganho}</dd>
      </dl>
    </article>
  )
}
