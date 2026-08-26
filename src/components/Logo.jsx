/** Marca da aplicacao: a lente dentro do quadro. */
export default function Logo({ tamanho = 30 }) {
  return (
    <svg
      className="logo"
      width={tamanho}
      height={tamanho}
      viewBox="0 0 64 64"
      role="img"
      aria-label="JOVI SmartLens"
    >
      <rect width="64" height="64" rx="18" fill="currentColor" />
      <circle cx="32" cy="32" r="13" fill="none" stroke="#fff" strokeWidth="3.2" />
      <path d="M32 19 L32 32 L42 39" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  )
}
