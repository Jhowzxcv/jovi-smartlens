import { useState } from 'react'
import Logo from './Logo'

/** Barra superior fixa, clara e fina, com o menu de navegação e a ação principal. */
export default function Header({ secoes }) {
  const [menuAberto, setMenuAberto] = useState(false)

  return (
    <header className="cabecalho">
      <a className="pular" href="#conteudo">
        Pular para o conteúdo
      </a>

      <div className="container cabecalho__linha">
        <a className="cabecalho__marca" href="#topo" onClick={() => setMenuAberto(false)}>
          <Logo />
          <span>
            JOVI <b>SmartLens</b>
          </span>
        </a>

        <nav
          id="menu-principal"
          className={`cabecalho__nav ${menuAberto ? 'cabecalho__nav--aberto' : ''}`}
          aria-label="Navegação principal"
        >
          <ul className="cabecalho__lista">
            {secoes.map((secao) => (
              <li key={secao.id}>
                <a href={`#${secao.id}`} onClick={() => setMenuAberto(false)}>
                  {secao.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          className="botao botao--primario botao--pequeno cabecalho__acao"
          href="#demo"
          onClick={() => setMenuAberto(false)}
        >
          Testar o SmartLens
        </a>

        <button
          className="cabecalho__menu"
          type="button"
          aria-expanded={menuAberto}
          aria-controls="menu-principal"
          onClick={() => setMenuAberto((aberto) => !aberto)}
        >
          <span className="sr-only">
            {menuAberto ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          </span>
          <span className={`cabecalho__traco ${menuAberto ? 'cabecalho__traco--x' : ''}`} aria-hidden="true" />
        </button>
      </div>
    </header>
  )
}
