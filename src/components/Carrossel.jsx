import { useEffect, useState } from 'react'

import VisorCamera from './VisorCamera'

const INTERVALO = 7000

/**
 * Abertura em carrossel, no formato dos banners da vivo: cada slide traz um
 * recurso da câmera, com troca automática, setas e indicadores.
 */
export default function Carrossel({ slides }) {
  const [indice, setIndice] = useState(0)
  const [pausado, setPausado] = useState(false)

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
        {slides.map((slide, posicao) => (
          <article
            key={slide.id}
            className={`slide ${posicao === indice ? 'slide--ativo' : ''}`}
            style={{ '--cena-a': slide.cores[0], '--cena-b': slide.cores[1] }}
            aria-hidden={posicao !== indice}
            aria-roledescription="slide"
            aria-label={`${posicao + 1} de ${slides.length}: ${slide.nome}`}
          >
            <div className="container slide__grade">
              <div className="slide__texto">
                <p className="slide__nome">{slide.nome}</p>
                <h2 className="slide__titulo">{slide.titulo}</h2>
                <p className="slide__apoio">{slide.texto}</p>

                <div className="slide__acoes">
                  <a className="botao botao--primario" href="#demo" tabIndex={posicao === indice ? 0 : -1}>
                    Testar o SmartLens
                  </a>
                  <a className="link-seta" href="#solucao" tabIndex={posicao === indice ? 0 : -1}>
                    Saiba mais
                  </a>
                </div>
              </div>

              <div className="slide__visual">
                <VisorCamera
                  modo={slide.modo}
                  cena={slide.cena}
                  confianca={slide.confianca}
                  cores={slide.cores}
                  exif={slide.exif}
                />
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="capa__controles container">
        <button
          className="capa__seta"
          type="button"
          onClick={() => irPara(indice - 1)}
          aria-label="Slide anterior"
        >
          <span aria-hidden="true">←</span>
        </button>

        <ul className="capa__pontos">
          {slides.map((slide, posicao) => (
            <li key={slide.id}>
              <button
                type="button"
                className={`capa__ponto ${posicao === indice ? 'capa__ponto--ativo' : ''}`}
                onClick={() => irPara(posicao)}
                aria-label={`Ir para ${slide.nome}`}
                aria-current={posicao === indice}
              />
            </li>
          ))}
        </ul>

        <button
          className="capa__seta"
          type="button"
          onClick={() => irPara(indice + 1)}
          aria-label="Próximo slide"
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  )
}
