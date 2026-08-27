import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'

export default function VisorCamera({
  modo = 'Super Macro',
  cena = 'Objeto a 2,4 cm da lente',
  confianca = null,
  cores = ['#1d3326', '#5f7a3f'],
  exif = '24 mm · f/1.8 · 1/200 · ISO 100',
  lendo = false,
  tamanho = 'normal',
  foto = null,
}) {
  const semMovimento = useReducedMotion()

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [5, -5]), {
    stiffness: 90,
    damping: 26,
    mass: 1.1,
  })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-5, 5]), {
    stiffness: 90,
    damping: 26,
    mass: 1.1,
  })

  function moverPonteiro(evento) {
    if (semMovimento || evento.pointerType !== 'mouse') return
    const limites = evento.currentTarget.getBoundingClientRect()
    x.set((evento.clientX - limites.left) / limites.width - 0.5)
    y.set((evento.clientY - limites.top) / limites.height - 0.5)
  }

  function resetarPonteiro() {
    x.set(0)
    y.set(0)
  }

  return (
    <div
      className={`visor visor--${tamanho}`}
      style={{ '--cena-a': cores[0], '--cena-b': cores[1], perspective: 900 }}
    >
      <motion.div
        className="visor__corpo"
        style={{ rotateX: semMovimento ? 0 : rotateX, rotateY: semMovimento ? 0 : rotateY }}
        onPointerMove={moverPonteiro}
        onPointerLeave={resetarPonteiro}
      >
        <div className="visor__tela">
          {foto && (
            <span className="visor__cena" aria-hidden="true">
              <img src={foto} alt="" loading="lazy" decoding="async" />
            </span>
          )}

          <p className="visor__leitura">
            <span className={lendo ? 'visor__estado visor__estado--lendo' : 'visor__estado'}>
              {lendo ? 'lendo cena' : 'pronta'}
            </span>
            <span>{exif}</span>
          </p>

          <div className="visor__quadro">
            <span className="visor__canto visor__canto--se" aria-hidden="true" />
            <span className="visor__canto visor__canto--sd" aria-hidden="true" />
            <span className="visor__canto visor__canto--ie" aria-hidden="true" />
            <span className="visor__canto visor__canto--id" aria-hidden="true" />
            <span className="visor__foco" aria-hidden="true" />
            {lendo && <span className="visor__varredura" aria-hidden="true" />}
          </div>

          <div className="visor__sugestao">
            <span className="visor__alvo" aria-hidden="true" />
            <span className="visor__texto">
              <b>Ativar {modo}</b>
              <small>{cena}</small>
            </span>
            {confianca !== null && <span className="visor__confianca">{confianca}%</span>}
          </div>

          <div className="visor__controles" aria-hidden="true">
            <span className="visor__miniatura" />
            <span className="visor__disparo" />
            <span className="visor__troca" />
          </div>
        </div>
      </motion.div>
    </div>
  )
}
