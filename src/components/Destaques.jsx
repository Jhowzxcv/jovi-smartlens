import Revelar from './Revelar'
import { MOLA_TOQUE } from '../animacoes'

export default function Destaques({ destaques }) {
  return (
    <section className="secao secao--clara">
      <div className="container destaques">
        {destaques.map((destaque, posicao) => (
          <Revelar
            elemento="article"
            key={destaque.id}
            className="destaque"
            atraso={posicao * 90}
            style={{ '--cena-a': destaque.cores[0], '--cena-b': destaque.cores[1] }}
            whileHover={{ y: -6, transition: MOLA_TOQUE }}
          >
            <div className="destaque__texto">
              <p className="rotulo">{destaque.nome}</p>
              <h2 className="destaque__titulo">{destaque.titulo}</h2>
              <p className="destaque__apoio">{destaque.texto}</p>
              <a className="link-seta" href="#solucao">
                Saiba mais
              </a>
            </div>
            <div className="destaque__arte" aria-hidden="true">
              {destaque.foto ? (
                <img src={destaque.foto} alt="" loading="lazy" decoding="async" />
              ) : (
                <span className="destaque__brilho" />
              )}
            </div>
          </Revelar>
        ))}
      </div>
    </section>
  )
}
