import { useRevelar } from '../hooks/useRevelar'

/**
 * Embrulha qualquer bloco na animacao de entrada por rolagem.
 * O atraso permite escalonar itens de uma mesma grade.
 */
export default function Revelar({
  children,
  className = '',
  atraso = 0,
  elemento: Elemento = 'div',
  ...resto
}) {
  const [alvo, visivel] = useRevelar()

  return (
    <Elemento
      ref={alvo}
      className={`revelar ${visivel ? 'revelar--visivel' : ''} ${className}`.trim()}
      style={{ transitionDelay: `${atraso}ms` }}
      {...resto}
    >
      {children}
    </Elemento>
  )
}
