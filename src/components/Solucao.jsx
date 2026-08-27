import CabecalhoSecao from './CabecalhoSecao'
import CaminhoToques from './CaminhoToques'
import CardRecurso from './CardRecurso'
import FundoParalaxe from './FundoParalaxe'
import Revelar from './Revelar'

export default function Solucao({ recursos, caminhoHoje, caminhoSmartLens }) {
  return (
    <section className="py-[clamp(4rem,8vw,7rem)] bg-white text-gray-900 secao--paralaxe" id="solucao">
      <FundoParalaxe posicao="direita" cor="var(--azul)" />
      <div className="max-w-[1240px] w-[calc(100%-3rem)] mx-auto">
        <CabecalhoSecao
          rotulo="A Solução"
          titulo="O menu cobra o preço no pior momento: enquanto a cena existe"
          texto="Quase todo mundo fotografa no automático porque o caminho até o modo certo é longo demais para o tempo que a cena dura. O SmartLens inverte a ordem: em vez de você procurar o recurso, o recurso aparece quando a leitura da cena pede."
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
