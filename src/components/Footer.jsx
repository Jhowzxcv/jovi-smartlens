import BotaoAnimado from './BotaoAnimado'
import Logo from './Logo'

export default function Footer({ secoes, integrantes }) {
  const ano = new Date().getFullYear()

  return (
    <footer className="rodape">
      <div className="max-w-[1240px] w-[calc(100%-3rem)] mx-auto rodape__grade">
        <div className="rodape__marca">
          <Logo tamanho={38} />
          <p className="rodape__frase">Descomplique a sua arte.</p>
          <p className="rodape__apoio">
            A interface inteligente do novo JOVI transforma a sua visão em foto sem pedir licença
            ao menu.
          </p>
          <BotaoAnimado elemento="a" className="inline-block px-7 py-3 rounded-full text-base font-semibold transition-colors duration-300 bg-blue-600 text-white hover:bg-blue-500" href="#demo">
            Testar o SmartLens
          </BotaoAnimado>
        </div>

        <nav className="rodape__coluna" aria-label="Navegação do rodapé">
          <p className="rodape__titulo">Seções</p>
          <ul>
            {secoes.map((secao) => (
              <li key={secao.id}>
                <a href={`#${secao.id}`}>{secao.rotulo}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="rodape__coluna">
          <p className="rodape__titulo">Integrantes</p>
          <ul>
            {integrantes.map((integrante) => (
              <li key={integrante.id}>
                {integrante.nome} — RM {integrante.rm}
              </li>
            ))}
          </ul>

          <p className="rodape__titulo rodape__titulo--espacado">Entrega irmã</p>
          <ul>
            <li>
              <a href="https://github.com/Jhowzxcv/jovi-smartlens" rel="noopener">
                Landing page de Front-End Design
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-[1240px] w-[calc(100%-3rem)] mx-auto rodape__creditos">
        <p>{ano} · Projeto acadêmico FIAP com a JOVI Smartphone</p>
        <p>Challenge 2026, Sprint 3 · Web Development</p>
      </div>
    </footer>
  )
}
