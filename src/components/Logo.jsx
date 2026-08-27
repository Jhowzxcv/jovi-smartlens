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
      <rect width="64" height="64" rx="15" fill="currentColor" />
      <g fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 25 V17 H23" />
        <path d="M41 17 H49 V25" />
        <path d="M49 39 V47 H41" />
        <path d="M23 47 H15 V39" />
      </g>
      <circle cx="32" cy="32" r="7" fill="#fff" />
    </svg>
  )
}
