import { useState } from 'react'

import BotaoAnimado from './BotaoAnimado'
import CabecalhoSecao from './CabecalhoSecao'
import Revelar from './Revelar'

const FORMULARIO_VAZIO = {
  nome: '',
  email: '',
  assunto: 'Dúvida sobre a solução',
  mensagem: '',
}

export default function Contato({ mensagens, aoEnviar, aoLimpar }) {
  const [formulario, setFormulario] = useState(FORMULARIO_VAZIO)
  const [erros, setErros] = useState({})
  const [enviado, setEnviado] = useState(false)

  function atualizarCampo(evento) {
    const { name, value } = evento.target
    setFormulario((anterior) => ({ ...anterior, [name]: value }))
    setEnviado(false)
  }

  function validar() {
    const novosErros = {}

    if (formulario.nome.trim().length < 3) {
      novosErros.nome = 'Escreva seu nome com pelo menos 3 letras.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formulario.email)) {
      novosErros.email = 'Esse e-mail está incompleto. Use o formato nome@email.com.'
    }
    if (formulario.mensagem.trim().length < 10) {
      novosErros.mensagem = 'Faltou a mensagem. Conte em uma frase o que você precisa.'
    }

    setErros(novosErros)
    return Object.keys(novosErros).length === 0
  }

  function enviar(evento) {
    evento.preventDefault()
    if (!validar()) return

    aoEnviar({
      id: `msg-${performance.now().toFixed(3)}`,
      ...formulario,
      nome: formulario.nome.trim(),
      email: formulario.email.trim(),
      mensagem: formulario.mensagem.trim(),
      enviadaEm: new Date().toLocaleString('pt-BR'),
    })

    setFormulario(FORMULARIO_VAZIO)
    setErros({})
    setEnviado(true)
  }

  return (
    <section className="secao secao--clara" id="contato">
      <div className="container">
        <CabecalhoSecao
          rotulo="Contato"
          titulo="Fale com a equipe"
          texto="Quer entender a proposta a fundo, sugerir um cenário que a gente não previu ou pedir a apresentação completa? Escreva aqui. O que você enviar fica salvo neste navegador para você reler depois."
        />

        <div className="contato">
          <Revelar elemento="form" className="formulario" onSubmit={enviar} noValidate>
            <div className="campo">
              <label htmlFor="nome">Nome</label>
              <input
                id="nome"
                name="nome"
                type="text"
                placeholder="Como podemos te chamar?"
                value={formulario.nome}
                onChange={atualizarCampo}
                aria-invalid={Boolean(erros.nome)}
              />
              {erros.nome && <span className="campo__erro">{erros.nome}</span>}
            </div>

            <div className="campo">
              <label htmlFor="email">E-mail</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="nome@email.com"
                value={formulario.email}
                onChange={atualizarCampo}
                aria-invalid={Boolean(erros.email)}
              />
              {erros.email && <span className="campo__erro">{erros.email}</span>}
            </div>

            <div className="campo">
              <label htmlFor="assunto">Assunto</label>
              <select
                id="assunto"
                name="assunto"
                value={formulario.assunto}
                onChange={atualizarCampo}
              >
                <option>Dúvida sobre a solução</option>
                <option>Sugestão de novo modo de câmera</option>
                <option>Parceria e imprensa</option>
                <option>Falar com a equipe do Challenge</option>
              </select>
            </div>

            <div className="campo">
              <label htmlFor="mensagem">Mensagem</label>
              <textarea
                id="mensagem"
                name="mensagem"
                rows="5"
                placeholder="Conte o que você quer saber sobre o SmartLens"
                value={formulario.mensagem}
                onChange={atualizarCampo}
                aria-invalid={Boolean(erros.mensagem)}
              />
              {erros.mensagem && <span className="campo__erro">{erros.mensagem}</span>}
            </div>

            <div className="formulario__envio">
              <BotaoAnimado className="botao botao--primario" type="submit">
                Enviar mensagem
              </BotaoAnimado>
              {enviado && (
                <p className="formulario__estado" role="status">
                  Mensagem enviada.
                </p>
              )}
            </div>
          </Revelar>

          <Revelar elemento="aside" className="canais" atraso={100}>
            <div>
              <p className="rotulo">Outros canais</p>
              <ul className="canais__lista">
                <li>
                  <a className="link-seta" href="mailto:smartlens@jovichallenge.com.br">
                    smartlens@jovichallenge.com.br
                  </a>
                </li>
                <li>
                  <a className="link-seta" href="https://www.instagram.com/" target="_blank" rel="noreferrer">
                    @jovi.smartlens no Instagram
                  </a>
                </li>
                <li>
                  <a className="link-seta" href="https://www.youtube.com/" target="_blank" rel="noreferrer">
                    A série de Reels no YouTube Shorts
                  </a>
                </li>
                <li>
                  <a className="link-seta" href="https://www.jovimobile.com/" target="_blank" rel="noreferrer">
                    jovimobile.com
                  </a>
                </li>
              </ul>
            </div>

            <div className="canais__historico">
              <p className="rotulo">Suas mensagens ({mensagens.length})</p>
              {mensagens.length === 0 ? (
                <p className="canais__vazio">Nada enviado ainda. O que você escrever aparece aqui.</p>
              ) : (
                <>
                  <ul className="canais__mensagens">
                    {mensagens.map((mensagem) => (
                      <li key={mensagem.id}>
                        <p className="canais__assunto">
                          <b>{mensagem.assunto}</b>
                          <span>{mensagem.enviadaEm}</span>
                        </p>
                        <p>{mensagem.mensagem}</p>
                      </li>
                    ))}
                  </ul>
                  <BotaoAnimado
                    className="botao botao--vazado botao--pequeno"
                    type="button"
                    onClick={aoLimpar}
                  >
                    Apagar histórico
                  </BotaoAnimado>
                </>
              )}
            </div>
          </Revelar>
        </div>
      </div>
    </section>
  )
}
