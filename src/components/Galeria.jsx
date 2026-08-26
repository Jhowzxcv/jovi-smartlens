import CabecalhoSecao from './CabecalhoSecao'
import CardTela from './CardTela'
import Revelar from './Revelar'

/** Secao "Galeria": as telas da interface em quatro cenarios de uso. */
export default function Galeria({ telas }) {
  return (
    <section className="secao secao--clara" id="galeria">
      <div className="container">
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
              />
            </Revelar>
          ))}
        </div>
      </div>
    </section>
  )
}
