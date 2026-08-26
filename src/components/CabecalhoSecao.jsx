import Revelar from './Revelar'

/** Cabecalho centralizado das secoes, no formato dos blocos da vivo. */
export default function CabecalhoSecao({ rotulo, titulo, texto, tema = 'claro' }) {
  return (
    <Revelar elemento="header" className={`cabecalho-secao cabecalho-secao--${tema}`}>
      {rotulo && <p className="rotulo">{rotulo}</p>}
      <h2 className="cabecalho-secao__titulo">{titulo}</h2>
      {texto && <p className="cabecalho-secao__texto">{texto}</p>}
    </Revelar>
  )
}
