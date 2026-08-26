/**
 * O visor do JOVI X300 Ultra: leitura do sensor no topo, molduras de
 * enquadramento e o card do SmartLens no rodapé, na altura do polegar.
 * Componente filho reutilizado pelo carrossel, pelo protótipo e pela galeria.
 */
export default function VisorCamera({
  modo = 'Super Macro',
  cena = 'Objeto a 2,4 cm da lente',
  confianca = null,
  cores = ['#1d3326', '#5f7a3f'],
  exif = '24 mm · f/1.8 · 1/200 · ISO 100',
  lendo = false,
  tamanho = 'normal',
}) {
  return (
    <div
      className={`visor visor--${tamanho}`}
      style={{ '--cena-a': cores[0], '--cena-b': cores[1] }}
    >
      <div className="visor__corpo">
        <div className="visor__tela">
          <p className="visor__leitura">
            <span className={lendo ? 'visor__estado visor__estado--lendo' : 'visor__estado'}>
              {lendo ? 'lendo cena' : 'pronta'}
            </span>
            <span>{exif}</span>
          </p>

          <div className="visor__quadro">
            <span className="visor__canto visor__canto--se" aria-hidden="true" />
            <span className="visor__canto visor__canto--sd" aria-hidden="true" />
            <span className="visor__canto visor__canto--ie" aria-hidden="true" />
            <span className="visor__canto visor__canto--id" aria-hidden="true" />
            <span className="visor__foco" aria-hidden="true" />
            {lendo && <span className="visor__varredura" aria-hidden="true" />}
          </div>

          <div className="visor__sugestao">
            <span className="visor__alvo" aria-hidden="true" />
            <span className="visor__texto">
              <b>Ativar {modo}</b>
              <small>{cena}</small>
            </span>
            {confianca !== null && <span className="visor__confianca">{confianca}%</span>}
          </div>

          <div className="visor__controles" aria-hidden="true">
            <span className="visor__miniatura" />
            <span className="visor__disparo" />
            <span className="visor__troca" />
          </div>
        </div>
      </div>
    </div>
  )
}
