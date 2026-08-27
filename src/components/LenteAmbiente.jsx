import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'

function AnelLente({ cores, reduzido }) {
  const grupo = useRef(null)
  const [corA, corB] = cores

  useFrame((estado, delta) => {
    const alvo = grupo.current
    if (!alvo) return

    if (!reduzido) {
      alvo.rotation.y += delta * 0.12
      alvo.rotation.z += delta * 0.03
    }

    const alvoX = estado.pointer.y * 0.12
    alvo.rotation.x += (alvoX - alvo.rotation.x) * 0.015
  })

  return (
    <group ref={grupo}>
      <mesh rotation={[Math.PI / 2.3, 0, 0]}>
        <torusGeometry args={[1.55, 0.05, 16, 100]} />
        <meshStandardMaterial
          color={corA}
          emissive={corA}
          emissiveIntensity={0.5}
          roughness={0.25}
          metalness={0.7}
        />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.5, 1]} />
        <meshStandardMaterial
          color={corB}
          emissive={corB}
          emissiveIntensity={0.3}
          roughness={0.2}
          metalness={0.3}
          wireframe
        />
      </mesh>
    </group>
  )
}

export default function LenteAmbiente({ cores = ['#415fff', '#8fa2ff'] }) {
  const reduzido = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  )

  return (
    <Canvas
      className="capa__lente"
      aria-hidden="true"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 4.4], fov: 42 }}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.7} />
      <pointLight position={[3, 2, 4]} intensity={1.3} />
      <pointLight position={[-3, -1, 2]} intensity={0.4} color={cores[1]} />
      <AnelLente cores={cores} reduzido={reduzido} />
    </Canvas>
  )
}
