import { useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'

import BotaoAnimado from './BotaoAnimado'
import CabecalhoSecao from './CabecalhoSecao'
import VisorCamera from './VisorCamera'
import CapturaCard from './CapturaCard'
import NumeroAnimado from './NumeroAnimado'
import Revelar from './Revelar'
import { MODOS_SMARTLENS } from '../data/conteudo'
import {
  mediaConfianca,
  melhorCaptura,
  modoMaisUsado,
  tempoEconomizado,
} from '../utils/camera'

export default function SmartLensDemo({
  capturas,
  ultimaCaptura,
  framesDisparados,
  aoCapturar,
  aoApagar,
  aoLimpar,
}) {
  const [lendo, setLendo] = useState(false)
  const temporizador = useRef(null)

  useEffect(() => () => clearTimeout(temporizador.current), [])

  function lerCena() {
    if (lendo) return
    setLendo(true)
    temporizador.current = setTimeout(() => {
      aoCapturar()
      setLendo(false)
    }, 700)
  }

  const idMelhor = melhorCaptura(capturas)
  const mostrandoCaptura = Boolean(ultimaCaptura) && !lendo
  const proxima = MODOS_SMARTLENS[framesDisparados % MODOS_SMARTLENS.length]

  const painel = [
    { id: 'total', termo: 'Leituras feitas', valor: <NumeroAnimado valor={framesDisparados} /> },
    {
      id: 'media',
      termo: 'Confiança média',
      valor: <NumeroAnimado valor={mediaConfianca(capturas)} sufixo="%" casasDecimais={1} />,
    },
    { id: 'modo', termo: 'Modo mais sugerido', valor: modoMaisUsado(capturas) },
    {
      id: 'tempo',
      termo: 'Segundos poupados',
      valor: <NumeroAnimado valor={tempoEconomizado(capturas.length)} sufixo=" s" casasDecimais={1} />,
    },
  ]

  return (
    <section className="py-[clamp(4rem,8vw,7rem)] bg-white text-gray-900 py-[clamp(4rem,8vw,7rem)] bg-gray-100 text-gray-900" id="demo">
      <div className="max-w-[1240px] w-[calc(100%-3rem)] mx-auto">
        <CabecalhoSecao
          rotulo="Protótipo"
          titulo="Leia uma cena e veja a sugestão aparecer"
          texto="Cada leitura simula o que o aparelho faria: identifica a cena, calcula a confiança e já aplica os parâmetros."
        />

        <div className="demo">
          <Revelar className="demo__aparelho">
            <VisorCamera
              modo={mostrandoCaptura ? ultimaCaptura.modo : proxima.nome}
              cena={
                lendo
                  ? 'Avaliando distância, luz e conteúdo'
                  : mostrandoCaptura
                    ? ultimaCaptura.cena
                    : 'Aguardando a próxima leitura'
              }
              confianca={mostrandoCaptura ? ultimaCaptura.confianca : null}
              cores={mostrandoCaptura ? ultimaCaptura.cores : proxima.cores}
              exif={
                mostrandoCaptura
                  ? `f/${ultimaCaptura.abertura} · 1/${ultimaCaptura.obturador} · ISO ${ultimaCaptura.iso}`
                  : '24 mm · f/1.6 · ISO auto'
              }
              foto={mostrandoCaptura ? ultimaCaptura.foto : proxima.foto}
              lendo={lendo}
            />

            <div className="demo__controles">
              <BotaoAnimado
                className="inline-block px-7 py-3 rounded-full text-base font-semibold transition-colors duration-300 bg-blue-600 text-white hover:bg-blue-500"
                type="button"
                onClick={lerCena}
                disabled={lendo}
                inativo={lendo}
              >
                {lendo ? 'Lendo a cena…' : 'Ler a cena'}
              </BotaoAnimado>
              <BotaoAnimado
                className="inline-block px-7 py-3 rounded-full text-base font-semibold transition-colors duration-300 bg-transparent border border-gray-200 text-gray-900 hover:border-blue-600 hover:text-blue-600"
                type="button"
                onClick={aoLimpar}
                disabled={capturas.length === 0}
                inativo={capturas.length === 0}
              >
                Limpar capturas
              </BotaoAnimado>
            </div>

            {mostrandoCaptura && (
              <p className="demo__dica" role="status">
                <b>{ultimaCaptura.modo}.</b> {ultimaCaptura.dica}
              </p>
            )}
          </Revelar>

          <div className="demo__saida">
            <Revelar elemento="dl" className="painel" atraso={80}>
              {painel.map((item) => (
                <div key={item.id} className="painel__item">
                  <dt>{item.termo}</dt>
                  <dd>{item.valor}</dd>
                </div>
              ))}
            </Revelar>

            {capturas.length === 0 ? (
              <p className="demo__vazio">
                Nenhuma captura ainda. Faça a primeira leitura para começar a galeria.
              </p>
            ) : (
              <ul className="capturas">
                <AnimatePresence initial={false}>
                  {capturas.map((captura) => (
                    <CapturaCard
                      key={captura.id}
                      captura={captura}
                      melhor={captura.id === idMelhor}
                      aoApagar={aoApagar}
                    />
                  ))}
                </AnimatePresence>
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
