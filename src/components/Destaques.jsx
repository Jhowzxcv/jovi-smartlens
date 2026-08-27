import Revelar from './Revelar'
import { MOLA_TOQUE } from '../animacoes'

export default function Destaques({ destaques }) {
  return (
    <section className="py-[clamp(4rem,8vw,7rem)] bg-white text-gray-900 py-[clamp(4rem,8vw,7rem)] bg-gray-100 text-gray-900">
      <div className="max-w-[1240px] w-[calc(100%-3rem)] mx-auto grid grid-cols-2 gap-6">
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
              <p className="mb-3 text-sm font-bold tracking-widest uppercase text-blue-600">{destaque.nome}</p>
              <h2 className="destaque__titulo">{destaque.titulo}</h2>
              <p className="destaque__apoio">{destaque.texto}</p>
              <a className="inline-flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-500 hover:gap-3 transition-all" href="#solucao">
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
