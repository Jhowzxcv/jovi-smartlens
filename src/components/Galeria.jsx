import CabecalhoSecao from './CabecalhoSecao'
import CardTela from './CardTela'
import Revelar from './Revelar'

export default function Galeria({ telas }) {
  return (
    <section className="secao secao--clara" id="galeria">
      <div className="container">
        <CabecalhoSecao
          rotulo="Galeria"
          titulo="A mesma sugestão, quatro cenas diferentes"
          texto="Veja como a sugestão aparece em fotos de perto, à noite, em retratos e em documentos."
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
