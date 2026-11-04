import CabecalhoSecao from './CabecalhoSecao'
import CaminhoToques from './CaminhoToques'
import CardRecurso from './CardRecurso'
import FundoParalaxe from './FundoParalaxe'
import Revelar from './Revelar'

export default function Solucao({ recursos, caminhoHoje, caminhoSmartLens }) {
  return (
    <section className="secao secao--paralaxe" id="solucao">
      <FundoParalaxe posicao="direita" cor="var(--azul)" />
      <div className="container">
        <CabecalhoSecao
          rotulo="A Solução"
          titulo="Encontre o modo certo antes de perder a foto"
          texto="Procurar o modo da câmera pode fazer você perder o momento. O SmartLens sugere um ajuste durante o enquadramento, e você decide se quer usar."
        />

        <div className="comparacao">
          <Revelar>
            <CaminhoToques rotulo="Hoje, em um celular comum" etapas={caminhoHoje} />
          </Revelar>
          <Revelar atraso={120}>
            <CaminhoToques rotulo="Com o SmartLens" etapas={caminhoSmartLens} destaque />
          </Revelar>
        </div>

        <div className="grade-cards">
          {recursos.map((recurso, posicao) => (
            <Revelar key={recurso.id} atraso={posicao * 80}>
              <CardRecurso icone={recurso.icone} titulo={recurso.titulo} texto={recurso.texto} />
            </Revelar>
          ))}
        </div>
      </div>
    </section>
  )
}
