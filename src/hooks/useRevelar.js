import { useEffect, useRef, useState } from 'react'

/**
 * Hook customizado de animacao na rolagem, no mesmo espirito dos blocos da vivo:
 * o conteudo entra suavemente quando encosta na area visivel e fica assim.
 *
 * @param {string} margem margem do observador, para antecipar ou atrasar a entrada
 * @returns {[object, boolean]} referencia do elemento e se ele ja foi revelado
 */
export function useRevelar(margem = '0px 0px -10% 0px') {
  const alvo = useRef(null)
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    const elemento = alvo.current
    if (!elemento) return

    // Sem suporte ao observador, o conteudo aparece direto.
    if (typeof IntersectionObserver === 'undefined') {
      setVisivel(true)
      return
    }

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisivel(true)
          observador.disconnect()
        }
      },
      { rootMargin: margem, threshold: 0.05 },
    )

    observador.observe(elemento)
    return () => observador.disconnect()
  }, [margem])

  return [alvo, visivel]
}
