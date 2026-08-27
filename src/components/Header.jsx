import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'

import BotaoAnimado from './BotaoAnimado'
import Logo from './Logo'
import { MOLA_TOQUE } from '../animacoes'

const PONTO_DE_CORTE = 1024

function useMobile(largura = PONTO_DE_CORTE) {
  const [mobile, setMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth <= largura,
  )

  useEffect(() => {
    const consulta = window.matchMedia(`(max-width: ${largura}px)`)
    const atualizar = () => setMobile(consulta.matches)
    atualizar()
    consulta.addEventListener('change', atualizar)
    return () => consulta.removeEventListener('change', atualizar)
  }, [largura])

  return mobile
}

export default function Header({ secoes }) {
  const [menuAberto, setMenuAberto] = useState(false)
  const mobile = useMobile()

  const { scrollY } = useScroll()
  const [comSombra, setComSombra] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setComSombra(y > 8))

  function fecharMenu() {
    setMenuAberto(false)
  }

  const itensNav = secoes.map((secao) => (
    <li key={secao.id}>
      <a href={`#${secao.id}`} onClick={fecharMenu}>
        {secao.rotulo}
      </a>
    </li>
  ))

  return (
    <motion.header
      className="cabecalho"
      animate={{
        boxShadow: comSombra
          ? '0px 10px 28px -22px rgba(20, 25, 40, 0.55)'
          : '0px 10px 28px -22px rgba(20, 25, 40, 0)',
      }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      <a className="pular" href="#conteudo">
        Pular para o conteúdo
      </a>

      <div className="max-w-[1240px] w-[calc(100%-3rem)] mx-auto cabecalho__linha">
        <a className="cabecalho__marca" href="#topo" onClick={fecharMenu}>
          <Logo />
          <span>
            JOVI <b>SmartLens</b>
          </span>
        </a>

        <nav id="menu-principal" className="cabecalho__nav" aria-label="Navegação principal">
          {mobile ? (
            <AnimatePresence initial={false}>
              {menuAberto && (
                <motion.ul
                  className="cabecalho__lista"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                >
                  {itensNav}
                </motion.ul>
              )}
            </AnimatePresence>
          ) : (
            <ul className="cabecalho__lista">{itensNav}</ul>
          )}
        </nav>

        <BotaoAnimado
          elemento="a"
          className="inline-block px-7 py-3 rounded-full text-base font-semibold transition-colors duration-300 bg-blue-600 text-white hover:bg-blue-500 botao--pequeno cabecalho__acao"
          href="#demo"
          onClick={fecharMenu}
        >
          Testar o SmartLens
        </BotaoAnimado>

        <motion.button
          className="cabecalho__menu"
          type="button"
          aria-expanded={menuAberto}
          aria-controls="menu-principal"
          onClick={() => setMenuAberto((aberto) => !aberto)}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.92 }}
          transition={MOLA_TOQUE}
        >
          <span className="sr-only">
            {menuAberto ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          </span>
          <span className={`cabecalho__traco ${menuAberto ? 'cabecalho__traco--x' : ''}`} aria-hidden="true" />
        </motion.button>
      </div>
    </motion.header>
  )
}
