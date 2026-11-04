import CabecalhoSecao from './CabecalhoSecao'
import PersonaCard from './PersonaCard'
import Revelar from './Revelar'

export default function PublicoAlvo({ personas }) {
  return (
    <section className="secao" id="publico">
      <div className="container">
        <CabecalhoSecao
          rotulo="Público-Alvo"
          titulo="Para quem usa a câmera no dia a dia"
          texto="Do quadro da aula ao vídeo para as redes: estudantes e criadores de conteúdo precisam trocar de modo sem perder tempo nos menus."
        />

        <div className="grade-cards grade-cards--tres">
          {personas.map((persona, posicao) => (
            <Revelar key={persona.id} atraso={posicao * 90}>
              <PersonaCard
                nome={persona.nome}
                papel={persona.papel}
                dor={persona.dor}
                ganho={persona.ganho}
              />
            </Revelar>
          ))}
        </div>

        <Revelar elemento="p" className="nota">
          Prefere ajustar por conta própria? Você pode dispensar a sugestão e continuar no manual.
        </Revelar>
      </div>
    </section>
  )
}
