import CabecalhoSecao from './CabecalhoSecao'
import PersonaCard from './PersonaCard'
import Revelar from './Revelar'

export default function PublicoAlvo({ personas }) {
  return (
    <section className="py-[clamp(4rem,8vw,7rem)] bg-white text-gray-900" id="publico">
      <div className="max-w-[1240px] w-[calc(100%-3rem)] mx-auto">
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
