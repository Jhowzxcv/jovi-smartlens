import { motion, useReducedMotion } from 'framer-motion'

import { MOLA_ENTRADA } from '../animacoes'

const variantes = {
  oculto: { opacity: 0, y: 18 },
  visivel: { opacity: 1, y: 0 },
}

export default function Revelar({
  children,
  className = '',
  atraso = 0,
  elemento = 'div',
  style,
  ...resto
}) {
  const semMovimento = useReducedMotion()
  const Componente = motion[elemento]

  return (
    <Componente
      className={`revelar ${className}`.trim()}
      style={style}
      variants={variantes}
      initial={semMovimento ? false : 'oculto'}
      whileInView="visivel"
      viewport={{ once: true, amount: 0.05, margin: '0px 0px -10% 0px' }}
      transition={{ ...MOLA_ENTRADA, delay: atraso / 1000 }}
      {...resto}
    >
      {children}
    </Componente>
  )
}
