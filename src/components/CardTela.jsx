import VisorCamera from './VisorCamera'

export default function CardTela({ titulo, legenda, modo, cenaCurta, exif, cores, foto }) {
  return (
    <figure className="tela">
      <div className="tela__palco">
        <VisorCamera
          modo={modo}
          cena={cenaCurta}
          cores={cores}
          exif={exif}
          foto={foto}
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
