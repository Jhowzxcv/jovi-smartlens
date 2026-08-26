/** Um momento da história do Story Canvas (filho de <Historia />). */
export default function CardMomento({ marcador, titulo, texto, cores }) {
  return (
    <article
      className="momento"
      style={{ '--cena-a': cores[0], '--cena-b': cores[1] }}
    >
      <div className="momento__arte" aria-hidden="true" />
      <div className="momento__texto">
        <p className="rotulo">{marcador}</p>
        <h3 className="momento__titulo">{titulo}</h3>
        <p className="momento__apoio">{texto}</p>
      </div>
    </article>
  )
}
