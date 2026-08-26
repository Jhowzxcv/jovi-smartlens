import { useEffect, useRef, useState } from 'react'

import CabecalhoSecao from './CabecalhoSecao'
import VisorCamera from './VisorCamera'
import CapturaCard from './CapturaCard'
import Revelar from './Revelar'
import {
  mediaConfianca,
  melhorCaptura,
  modoMaisUsado,
  tempoEconomizado,
} from '../utils/camera'

/**
 * Protótipo interativo do SmartLens.
 * As capturas vêm do componente pai (App) e ficam salvas no localStorage;
 * a leitura da cena e os números do painel usam operações de Math.
 */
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

  // Limpa o temporizador se o componente sair da tela no meio da leitura.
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

  const painel = [
    { id: 'total', termo: 'Leituras feitas', valor: framesDisparados },
    { id: 'media', termo: 'Confiança média', valor: `${mediaConfianca(capturas)}%` },
    { id: 'modo', termo: 'Modo mais sugerido', valor: modoMaisUsado(capturas) },
    { id: 'tempo', termo: 'Segundos poupados', valor: `${tempoEconomizado(capturas.length)} s` },
  ]

  return (
    <section className="secao secao--clara" id="demo">
      <div className="container">
        <CabecalhoSecao
          rotulo="Protótipo"
          titulo="Leia uma cena e veja a sugestão aparecer"
          texto="Cada leitura simula o que o aparelho faria: identifica a cena, calcula a confiança e já aplica os parâmetros. As capturas ficam salvas no seu navegador, então elas continuam aqui quando você voltar."
        />

        <div className="demo">
          <Revelar className="demo__aparelho">
            <VisorCamera
              modo={mostrandoCaptura ? ultimaCaptura.modo : 'Super Macro'}
              cena={
                lendo
                  ? 'Avaliando distância, luz e conteúdo'
                  : mostrandoCaptura
                    ? ultimaCaptura.cena
                    : 'Aguardando a primeira leitura'
              }
              confianca={mostrandoCaptura ? ultimaCaptura.confianca : null}
              cores={mostrandoCaptura ? ultimaCaptura.cores : undefined}
              exif={
                mostrandoCaptura
                  ? `f/${ultimaCaptura.abertura} · 1/${ultimaCaptura.obturador} · ISO ${ultimaCaptura.iso}`
                  : '24 mm · f/1.6 · ISO auto'
              }
              lendo={lendo}
            />

            <div className="demo__controles">
              <button className="botao botao--primario" type="button" onClick={lerCena} disabled={lendo}>
                {lendo ? 'Lendo a cena…' : 'Ler a cena'}
              </button>
              <button
                className="botao botao--vazado"
                type="button"
                onClick={aoLimpar}
                disabled={capturas.length === 0}
              >
                Limpar capturas
              </button>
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
                {capturas.map((captura) => (
                  <CapturaCard
                    key={captura.id}
                    captura={captura}
                    melhor={captura.id === idMelhor}
                    aoApagar={aoApagar}
                  />
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
