/** Card de um integrante da equipe (filho de <Equipe />). */
export default function MembroCard({ nome, rm, funcao }) {
  const iniciais = nome
    .split(' ')
    .filter((parte) => parte.length > 3)
    .slice(0, 2)
    .map((parte) => parte[0])
    .join('')

  return (
    <article className="card card--membro">
      <span className="membro__avatar" aria-hidden="true">
        {iniciais}
      </span>
      <h3 className="card__titulo">{nome}</h3>
      <p className="card__papel">{funcao}</p>
      <p className="membro__rm">RM {rm}</p>
    </article>
  )
}
