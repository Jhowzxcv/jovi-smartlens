import { motion } from 'framer-motion'

import { MOLA_TOQUE } from '../animacoes'
import { formatarDistancia } from '../utils/camera'

export default function CapturaCard({ captura, melhor, aoApagar }) {
  const [corA, corB] = captura.cores ?? ['#1d3326', '#5f7a3f']

  return (
    <motion.li
      className={`captura ${melhor ? 'captura--melhor' : ''}`}
      layout
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
      whileHover={{ y: -4, transition: MOLA_TOQUE }}
      transition={{ type: 'spring', stiffness: 100, damping: 22, mass: 0.9 }}
    >
      <div
        className="captura__cena"
        style={{ '--cena-a': corA, '--cena-b': corB }}
        role="img"
        aria-label={`Simulação de ${captura.modo}: ${captura.cena}`}
      >
        {captura.foto && (
          <img className="captura__foto" src={captura.foto} alt="" loading="lazy" decoding="async" />
        )}
        {melhor && <span className="captura__selo">Melhor leitura</span>}
        <span className="captura__confianca">{captura.confianca}%</span>
      </div>

      <div className="captura__info">
        <h4 className="captura__modo">{captura.modo}</h4>
        <dl className="captura__exif">
          <div>
            <dt>ISO</dt>
            <dd>{captura.iso}</dd>
          </div>
          <div>
            <dt>Abertura</dt>
            <dd>f/{captura.abertura}</dd>
          </div>
          <div>
            <dt>Obturador</dt>
            <dd>1/{captura.obturador}</dd>
          </div>
          <div>
            <dt>Distância</dt>
            <dd>{formatarDistancia(captura.distancia)}</dd>
          </div>
        </dl>

        <motion.button
          className="captura__descartar"
          type="button"
          onClick={() => aoApagar(captura.id)}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          transition={MOLA_TOQUE}
        >
          Descartar
        </motion.button>
      </div>
    </motion.li>
  )
}
