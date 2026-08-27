import CabecalhoSecao from './CabecalhoSecao'
import MembroCard from './MembroCard'
import Revelar from './Revelar'

export default function Equipe({ integrantes }) {
  return (
    <section className="py-[clamp(4rem,8vw,7rem)] bg-white text-gray-900" id="equipe">
      <div className="max-w-[1240px] w-[calc(100%-3rem)] mx-auto">
        <CabecalhoSecao
          rotulo="Nossa Equipe"
          titulo="Quem desenvolveu o JOVI SmartLens"
          texto="Somos quatro alunos da FIAP no Challenge 2026 em parceria com a JOVI. Levamos a solução do Story Canvas até este protótipo."
        />

        <div className="grade-cards">
          {integrantes.map((integrante, posicao) => (
            <Revelar key={integrante.id} atraso={posicao * 80}>
              <MembroCard
                nome={integrante.nome}
                rm={integrante.rm}
                funcao={integrante.funcao}
              />
            </Revelar>
          ))}
        </div>
      </div>
    </section>
  )
}
