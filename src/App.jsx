import { useState } from 'react'

import Header from './components/Header'
import Carrossel from './components/Carrossel'
import Destaques from './components/Destaques'
import Solucao from './components/Solucao'
import Historia from './components/Historia'
import SmartLensDemo from './components/SmartLensDemo'
import PublicoAlvo from './components/PublicoAlvo'
import Galeria from './components/Galeria'
import Equipe from './components/Equipe'
import Contato from './components/Contato'
import Footer from './components/Footer'

import { useLocalStorage } from './hooks/useLocalStorage'
import { gerarCaptura } from './utils/camera'
import {
  SECOES,
  SLIDES,
  DESTAQUES,
  RECURSOS,
  CAMINHO_HOJE,
  CAMINHO_SMARTLENS,
  MOMENTOS,
  PERSONAS,
  TELAS,
  EQUIPE,
} from './data/conteudo'

export default function App() {
  const [capturas, setCapturas, limparCapturas] = useLocalStorage('jovi:capturas', [])
  const [contador, setContador, zerarContador] = useLocalStorage('jovi:contador', 0)
  const [mensagens, setMensagens, limparMensagens] = useLocalStorage('jovi:mensagens', [])
  const [ultimaCaptura, setUltimaCaptura] = useState(null)

  function capturar() {
    const proximaLeitura = contador + 1
    const nova = gerarCaptura(proximaLeitura)

    setContador(proximaLeitura)
    setUltimaCaptura(nova)
    setCapturas((anteriores) => [nova, ...anteriores].slice(0, 12))
  }

  function apagarCaptura(id) {
    setCapturas((anteriores) => anteriores.filter((captura) => captura.id !== id))
  }

  function limparTudo() {
    limparCapturas()
    zerarContador()
    setUltimaCaptura(null)
  }

  function registrarMensagem(mensagem) {
    setMensagens((anteriores) => [mensagem, ...anteriores].slice(0, 20))
  }

  return (
    <div className="app">
      <Header secoes={SECOES} />
      <aside className="s4 bg-blue-50 px-5 py-3 text-center text-sm text-blue-950">Protótipo acadêmico · Cenas e sensores simulados · <a className="font-bold underline" href="/entrar">Entrar na Central</a> · <a className="underline" href="/ajuda">Como usar</a></aside>
      <main id="conteudo">
        <Carrossel slides={SLIDES} />
        <Destaques destaques={DESTAQUES} />
        <Solucao
          recursos={RECURSOS}
          caminhoHoje={CAMINHO_HOJE}
          caminhoSmartLens={CAMINHO_SMARTLENS}
        />

        <Historia momentos={MOMENTOS} />
        <SmartLensDemo
          capturas={capturas}
          ultimaCaptura={ultimaCaptura}
          framesDisparados={contador}
          aoCapturar={capturar}
          aoApagar={apagarCaptura}
          aoLimpar={limparTudo}
        />

        <PublicoAlvo personas={PERSONAS} />
        <Galeria telas={TELAS} />
        <Equipe integrantes={EQUIPE} />
        <Contato
          mensagens={mensagens}
          aoEnviar={registrarMensagem}
          aoLimpar={limparMensagens}
        />
      </main>

      <Footer secoes={SECOES} integrantes={EQUIPE} />
    </div>
  )
}
