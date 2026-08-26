import { formatarDistancia } from '../utils/camera'

/** Uma captura simulada do protótipo (filho de <SmartLensDemo />). */
export default function CapturaCard({ captura, melhor, aoApagar }) {
  const [corA, corB] = captura.cores ?? ['#1d3326', '#5f7a3f']

  return (
    <li className={`captura ${melhor ? 'captura--melhor' : ''}`}>
      <div
        className="captura__cena"
        style={{ '--cena-a': corA, '--cena-b': corB }}
        role="img"
        aria-label={`Simulação de ${captura.modo}: ${captura.cena}`}
      >
        {melhor && <span className="captura__selo">Melhor leitura</span>}
        <span className="captura__confianca">{captura.confianca}%</span>
      </div>

      <div className="captura__info">
        <h4 className="captura__modo">{captura.modo}</h4>

        <dl className="captura__exif">
          <div>
            <dt>ISO</dt>
            <dd>{captura.iso}</dd>
          </div>
          <div>
            <dt>Abertura</dt>
            <dd>f/{captura.abertura}</dd>
          </div>
          <div>
            <dt>Obturador</dt>
            <dd>1/{captura.obturador}</dd>
          </div>
          <div>
            <dt>Distância</dt>
            <dd>{formatarDistancia(captura.distancia)}</dd>
          </div>
        </dl>

        <button className="captura__descartar" type="button" onClick={() => aoApagar(captura.id)}>
          Descartar
        </button>
      </div>
    </li>
  )
}
