import VisorCamera from './VisorCamera'

/** Card de uma tela da interface (filho de <Galeria />). */
export default function CardTela({ titulo, legenda, modo, cenaCurta, exif, cores }) {
  return (
    <figure className="tela">
      <div className="tela__palco">
        <VisorCamera
          modo={modo}
          cena={cenaCurta}
          cores={cores}
          exif={exif}
          tamanho="compacto"
        />
      </div>

      <figcaption className="tela__legenda">
        <h3>{titulo}</h3>
        <p>{legenda}</p>
      </figcaption>
    </figure>
  )
}
