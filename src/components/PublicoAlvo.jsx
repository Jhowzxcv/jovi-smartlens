import CabecalhoSecao from './CabecalhoSecao'
import PersonaCard from './PersonaCard'
import Revelar from './Revelar'

/** Secao "Público-Alvo": quem trava hoje e o que muda com a sugestão. */
export default function PublicoAlvo({ personas }) {
  return (
    <section className="secao" id="publico">
      <div className="container">
        <CabecalhoSecao
          rotulo="Público-Alvo"
          titulo="Quem quer o resultado do ajuste manual sem ter que aprender o ajuste"
          texto="Jovens universitários, criadores de conteúdo e entusiastas de fotografia. Para eles a foto entra na conversa no mesmo dia: vira story, Reels e portfólio. Encurtar o caminho entre ver e registrar é a diferença entre publicar e perder o assunto."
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
          A sugestão sempre pode ser recusada com um toque: quem já sabe o que quer fotografar
          nunca perde o controle da câmera para a inteligência dela.
        </Revelar>
      </div>
    </section>
  )
}
