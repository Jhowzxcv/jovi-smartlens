import CabecalhoSecao from './CabecalhoSecao'
import MembroCard from './MembroCard'
import Revelar from './Revelar'

/** Secao "Nossa Equipe": quem assinou cada parte do projeto. */
export default function Equipe({ integrantes }) {
  return (
    <section className="secao" id="equipe">
      <div className="container">
        <CabecalhoSecao
          rotulo="Nossa Equipe"
          titulo="Quem desenvolveu o JOVI SmartLens"
          texto="Somos quatro alunos da FIAP no Challenge 2026 em parceria com a JOVI. Levamos a solução do Story Canvas até este protótipo em React."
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
