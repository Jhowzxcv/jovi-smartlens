import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function NumeroAnimado({ valor, sufixo = '', casasDecimais = 0 }) {
  const [exibido, setExibido] = useState(valor)
  const anterior = useRef(valor)

  useEffect(() => {
    const alvo = { n: anterior.current }
    const tween = gsap.to(alvo, {
      n: valor,
      duration: 0.9,
      ease: 'power1.out',
      onUpdate: () => setExibido(alvo.n),
    })

    anterior.current = valor
    return () => tween.kill()
  }, [valor])

  return (
    <>
      {exibido.toFixed(casasDecimais)}
      {sufixo}
    </>
  )
}
