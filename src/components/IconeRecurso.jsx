const TRACOS = {
  leitura: (
    <>
      <rect x="4" y="7" width="24" height="18" rx="4" />
      <circle cx="16" cy="16" r="5" />
    </>
  ),
  lente: (
    <>
      <circle cx="16" cy="16" r="11" />
      <circle cx="16" cy="16" r="4" />
      <path d="M16 5 L21 12" />
    </>
  ),
  toque: (
    <>
      <circle cx="16" cy="12" r="5" />
      <path d="M11 27c0-5 2.5-8 5-8s5 3 5 8" />
    </>
  ),
  memoria: (
    <>
      <path d="M27 16a11 11 0 1 1-3.5-8" />
      <path d="M27 5v7h-7" />
    </>
  ),
}

/** Pequeno traco que acompanha cada recurso (filho de <CardRecurso />). */
export default function IconeRecurso({ nome }) {
  return (
    <svg className="icone" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {TRACOS[nome] ?? TRACOS.leitura}
      </g>
    </svg>
  )
}
