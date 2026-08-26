import CabecalhoSecao from './CabecalhoSecao'
import CardMomento from './CardMomento'
import Revelar from './Revelar'

/** A narrativa da campanha de minivídeos, em três momentos. */
export default function Historia({ momentos }) {
  return (
    <section className="secao secao--escura" id="historia">
      <div className="container">
        <CabecalhoSecao
          tema="escuro"
          rotulo="A história"
          titulo="A mesma cena, com e sem o SmartLens"
          texto="É o roteiro da nossa campanha de minivídeos: a foto que Leo perdeu, a sugestão que chegou antes do menu e o resultado que ele imaginou desde o começo."
        />

        <div className="momentos">
          {momentos.map((momento, posicao) => (
            <Revelar key={momento.id} atraso={posicao * 110}>
              <CardMomento
                marcador={momento.marcador}
                titulo={momento.titulo}
                texto={momento.texto}
                cores={momento.cores}
              />
            </Revelar>
          ))}
        </div>
      </div>
    </section>
  )
}
