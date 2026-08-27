import CabecalhoSecao from './CabecalhoSecao'
import CardMomento from './CardMomento'
import FundoParalaxe from './FundoParalaxe'
import Revelar from './Revelar'

export default function Historia({ momentos }) {
  return (
    <section className="py-[clamp(4rem,8vw,7rem)] bg-white text-gray-900 py-[clamp(4rem,8vw,7rem)] bg-[#161b26] text-white secao--paralaxe" id="historia">
      <FundoParalaxe posicao="esquerda" cor="#546fff" />
      <div className="max-w-[1240px] w-[calc(100%-3rem)] mx-auto">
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
                foto={momento.foto}
              />
            </Revelar>
          ))}
        </div>
      </div>
    </section>
  )
}
