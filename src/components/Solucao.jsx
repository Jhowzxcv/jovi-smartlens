import CabecalhoSecao from './CabecalhoSecao'
import CaminhoToques from './CaminhoToques'
import CardRecurso from './CardRecurso'
import Revelar from './Revelar'

/**
 * Secao "A Solução": o problema medido em toques e os quatro recursos que o
 * SmartLens coloca no lugar do menu.
 */
export default function Solucao({ recursos, caminhoHoje, caminhoSmartLens }) {
  return (
    <section className="secao" id="solucao">
      <div className="container">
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
