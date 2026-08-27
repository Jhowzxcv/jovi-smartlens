import Revelar from './Revelar'

export default function CabecalhoSecao({ rotulo, titulo, texto, tema = 'claro' }) {
  return (
    <Revelar elemento="header" className={`cabecalho-secao cabecalho-secao--${tema}`}>
      {rotulo && <p className="mb-3 text-sm font-bold tracking-widest uppercase text-blue-600">{rotulo}</p>}
      <h2 className="mb-4 text-[clamp(1.7rem,3.2vw,2.6rem)] font-bold">{titulo}</h2>
      {texto && <p className="m-0 text-lg text-gray-500">{texto}</p>}
    </Revelar>
  )
}
