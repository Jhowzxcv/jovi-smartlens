import { motion, useReducedMotion } from 'framer-motion'

import { MOLA_TOQUE } from '../animacoes'

export default function BotaoAnimado({ elemento = 'button', inativo = false, ...resto }) {
  const semMovimento = useReducedMotion()
  const Componente = motion[elemento]
  const parado = inativo || semMovimento

  return (
    <Componente
      whileHover={parado ? undefined : { scale: 1.04, y: -2 }}
      whileTap={parado ? undefined : { scale: 0.97, y: 0 }}
      transition={MOLA_TOQUE}
      {...resto}
    />
  )
}
