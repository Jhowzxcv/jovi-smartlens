import CabecalhoSecao from './CabecalhoSecao'
import CardMomento from './CardMomento'
import FundoParalaxe from './FundoParalaxe'
import Revelar from './Revelar'

export default function Historia({ momentos }) {
  return (
    <section className="secao secao--escura secao--paralaxe" id="historia">
      <FundoParalaxe posicao="esquerda" cor="#546fff" />
      <div className="container">
        <CabecalhoSecao
          tema="escuro"
          rotulo="A história"
          titulo="A mesma cena, com e sem o SmartLens"
          texto="Leo encontra um inseto na trilha. Enquanto procura o modo Macro, o inseto voa. Como seria com o SmartLens?"
        />

        <div className="momentos">
          {momentos.map((momento, posicao) => (
            <Revelar key={momento.id} atraso={posicao * 110}>
              <CardMomento
                marcador={momento.marcador}
                titulo={momento.titulo}
                texto={momento.texto}
                cores={momento.cores}
                foto={momento.foto}
              />
            </Revelar>
          ))}
        </div>
      </div>
    </section>
  )
}
