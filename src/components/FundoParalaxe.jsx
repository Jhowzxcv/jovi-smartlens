import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function FundoParalaxe({ cor = 'var(--azul)', posicao = 'direita' }) {
  const alvo = useRef(null)

  useEffect(() => {
    const elemento = alvo.current
    if (!elemento) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const tween = gsap.fromTo(
      elemento,
      { yPercent: -9 },
      {
        yPercent: 9,
        ease: 'none',
        scrollTrigger: {
          trigger: elemento.closest('.secao'),
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.4,
        },
      },
    )

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [])

  return (
    <span
      ref={alvo}
      className={`paralaxe-fundo paralaxe-fundo--${posicao}`}
      style={{ '--cor-fundo': cor }}
      aria-hidden="true"
    />
  )
}
