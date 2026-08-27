export default function CaminhoToques({ rotulo, etapas, destaque = false }) {
  return (
    <article className={`caminho ${destaque ? 'caminho--destaque' : ''}`}>
      <p className="mb-3 text-sm font-bold tracking-widest uppercase text-blue-600">{rotulo}</p>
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
