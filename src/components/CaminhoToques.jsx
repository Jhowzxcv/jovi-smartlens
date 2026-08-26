/**
 * Compara o caminho até a foto. A contagem de toques vem do próprio array de
 * etapas, então o número nunca desencontra da lista ao lado.
 */
export default function CaminhoToques({ rotulo, etapas, destaque = false }) {
  return (
    <article className={`caminho ${destaque ? 'caminho--destaque' : ''}`}>
      <p className="rotulo">{rotulo}</p>

      <ol className="caminho__etapas">
        {etapas.map((etapa) => (
          <li key={etapa}>{etapa}</li>
        ))}
      </ol>

      <p className="caminho__contagem">
        <b>{etapas.length}</b>
        <span>{etapas.length === 1 ? 'toque até o disparo' : 'toques até o disparo'}</span>
      </p>
    </article>
  )
}
