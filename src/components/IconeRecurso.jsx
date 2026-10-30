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
  manual: (
    <>
      <path d="M8 6v20M16 6v20M24 6v20" />
      <circle cx="8" cy="12" r="2.4" fill="currentColor" stroke="none" />
      <circle cx="16" cy="20" r="2.4" fill="currentColor" stroke="none" />
      <circle cx="24" cy="9" r="2.4" fill="currentColor" stroke="none" />
    </>
  ),
}

export default function IconeRecurso({ nome }) {
  return (
    <svg className="icone" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {TRACOS[nome] ?? TRACOS.leitura}
      </g>
    </svg>
  )
}
