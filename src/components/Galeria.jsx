import CabecalhoSecao from './CabecalhoSecao'
import CardTela from './CardTela'
import Revelar from './Revelar'

export default function Galeria({ telas }) {
  return (
    <section className="py-[clamp(4rem,8vw,7rem)] bg-white text-gray-900 py-[clamp(4rem,8vw,7rem)] bg-gray-100 text-gray-900" id="galeria">
      <div className="max-w-[1240px] w-[calc(100%-3rem)] mx-auto">
        <CabecalhoSecao
          rotulo="Galeria"
          titulo="A mesma sugestão, quatro cenas diferentes"
          texto="O padrão não muda de um cenário para o outro: um card discreto no rodapé, o assunto sempre livre e um toque para aceitar. É o que garante que ninguém precise reaprender a câmera a cada situação."
        />

        <div className="galeria">
          {telas.map((tela, posicao) => (
            <Revelar key={tela.id} atraso={posicao * 80}>
              <CardTela
                titulo={tela.titulo}
                legenda={tela.legenda}
                modo={tela.modo}
                cenaCurta={tela.cenaCurta}
                exif={tela.exif}
                cores={tela.cores}
                foto={tela.foto}
              />
            </Revelar>
          ))}
        </div>
      </div>
    </section>
  )
}
