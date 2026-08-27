import { lazy, Suspense, useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

import BotaoAnimado from './BotaoAnimado'
import VisorCamera from './VisorCamera'
import { MOLA_TOQUE } from '../animacoes'

const LenteAmbiente = lazy(() => import('./LenteAmbiente'))

const INTERVALO = 7000

const grupoTexto = {
  oculto: {},
  visivel: { transition: { staggerChildren: 0.13, delayChildren: 0.1 } },
}

const itemTexto = {
  oculto: { opacity: 0, y: 16 },
  visivel: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 80, damping: 22, mass: 0.9 },
  },
}

const itemVisual = {
  oculto: { opacity: 0, y: 16, scale: 0.98 },
  visivel: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 70, damping: 20, mass: 0.9, delay: 0.15 },
  },
}

export default function Carrossel({ slides }) {
  const [indice, setIndice] = useState(0)
  const [pausado, setPausado] = useState(false)
  const semMovimento = useReducedMotion()

  const [telaAmpla, setTelaAmpla] = useState(
    () => typeof window !== 'undefined' && window.innerWidth > 768,
  )

  useEffect(() => {
    const consulta = window.matchMedia('(min-width: 769px)')
    const atualizar = () => setTelaAmpla(consulta.matches)
    atualizar()
    consulta.addEventListener('change', atualizar)
    return () => consulta.removeEventListener('change', atualizar)
  }, [])

  useEffect(() => {
    if (pausado || slides.length < 2) return

    const relogio = setInterval(() => {
      setIndice((atual) => (atual + 1) % slides.length)
    }, INTERVALO)

    return () => clearInterval(relogio)
  }, [pausado, slides.length])

  function irPara(proximo) {
    const total = slides.length
    setIndice(((proximo % total) + total) % total)
  }

  return (
    <section
      className="capa"
      id="topo"
      aria-roledescription="carrossel"
      aria-label="Destaques do JOVI SmartLens"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocusCapture={() => setPausado(true)}
      onBlurCapture={() => setPausado(false)}
    >
      <h1 className="sr-only">JOVI SmartLens: a câmera que reconhece a cena antes do menu</h1>
      <div className="capa__palco">
        {slides.map((slide, posicao) => {
          const ativo = posicao === indice

          return (
            <article
              key={slide.id}
              className={`slide ${ativo ? 'slide--ativo' : ''}`}
              style={{ '--cena-a': slide.cores[0], '--cena-b': slide.cores[1] }}
              aria-hidden={!ativo}
              aria-roledescription="slide"
              aria-label={`${posicao + 1} de ${slides.length}: ${slide.nome}`}
            >
              {slide.foto && (
                <span className="slide__fundo" aria-hidden="true">
                  <img src={slide.foto} alt="" fetchpriority={ativo ? 'high' : 'low'} decoding="async" />
                </span>
              )}

              <div className="max-w-[1240px] w-[calc(100%-3rem)] mx-auto slide__grade">
                <motion.div
                  className="slide__texto"
                  variants={grupoTexto}
                  initial={semMovimento ? false : 'oculto'}
                  animate={ativo ? 'visivel' : 'oculto'}
                >
                  <motion.p className="slide__nome" variants={itemTexto}>
                    {slide.nome}
                  </motion.p>
                  <motion.h2 className="slide__titulo" variants={itemTexto}>
                    {slide.titulo}
                  </motion.h2>
                  <motion.p className="slide__apoio" variants={itemTexto}>
                    {slide.texto}
                  </motion.p>

                  <motion.div className="slide__acoes" variants={itemTexto}>
                    <BotaoAnimado
                      elemento="a"
                      className="inline-block px-7 py-3 rounded-full text-base font-semibold transition-colors duration-300 bg-blue-600 text-white hover:bg-blue-500"
                      href="#demo"
                      tabIndex={ativo ? 0 : -1}
                    >
                      Testar o SmartLens
                    </BotaoAnimado>
                    <a className="inline-flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-500 hover:gap-3 transition-all" href="#solucao" tabIndex={ativo ? 0 : -1}>
                      Saiba mais
                    </a>
                  </motion.div>
                </motion.div>

                <motion.div
                  className="slide__visual"
                  variants={itemVisual}
                  initial={semMovimento ? false : 'oculto'}
                  animate={ativo ? 'visivel' : 'oculto'}
                >
                  {ativo && telaAmpla && !semMovimento && (
                    <Suspense fallback={null}>
                      <LenteAmbiente cores={slide.cores} />
                    </Suspense>
                  )}
                  <VisorCamera
                    modo={slide.modo}
                    cena={slide.cena}
                    confianca={slide.confianca}
                    cores={slide.cores}
                    exif={slide.exif}
                    foto={slide.foto}
                  />
                </motion.div>
              </div>
            </article>
          )
        })}
      </div>

      <div className="capa__controles max-w-[1240px] w-[calc(100%-3rem)] mx-auto">
        <motion.button
          className="capa__seta"
          type="button"
          onClick={() => irPara(indice - 1)}
          aria-label="Slide anterior"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          transition={MOLA_TOQUE}
        >
          <span aria-hidden="true">←</span>
        </motion.button>

        <ul className="capa__pontos">
          {slides.map((slide, posicao) => (
            <li key={slide.id}>
              <motion.button
                type="button"
                className={`capa__ponto ${posicao === indice ? 'capa__ponto--ativo' : ''}`}
                onClick={() => irPara(posicao)}
                aria-label={`Ir para ${slide.nome}`}
                aria-current={posicao === indice}
                whileHover={{ scale: 1.35 }}
                whileTap={{ scale: 0.9 }}
                transition={MOLA_TOQUE}
              />
            </li>
          ))}
        </ul>

        <motion.button
          className="capa__seta"
          type="button"
          onClick={() => irPara(indice + 1)}
          aria-label="Próximo slide"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          transition={MOLA_TOQUE}
        >
          <span aria-hidden="true">→</span>
        </motion.button>
      </div>
    </section>
  )
}
