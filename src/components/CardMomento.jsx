export default function CardMomento({ marcador, titulo, texto, cores, foto }) {
  return (
    <article
      className="momento"
      style={{ '--cena-a': cores[0], '--cena-b': cores[1] }}
    >
      <div className="momento__arte" aria-hidden="true">
        {foto && <img src={foto} alt="" loading="lazy" decoding="async" />}
      </div>
      <div className="momento__texto">
        <p className="mb-3 text-sm font-bold tracking-widest uppercase text-blue-600">{marcador}</p>
        <h3 className="momento__titulo">{titulo}</h3>
        <p className="momento__apoio">{texto}</p>
      </div>
    </article>
  )
}
