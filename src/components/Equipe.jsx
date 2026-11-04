import CabecalhoSecao from './CabecalhoSecao'
import MembroCard from './MembroCard'
import Revelar from './Revelar'

export default function Equipe({ integrantes }) {
  return (
    <section className="secao" id="equipe">
      <div className="container">
        <CabecalhoSecao
          rotulo="Nossa Equipe"
          titulo="Quem desenvolveu o JOVI SmartLens"
          texto="Equipe LJP Solutions, da FIAP. Projeto desenvolvido para o Challenge JOVI 2026."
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
