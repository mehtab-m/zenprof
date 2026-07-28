import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { TriggerNode } from './TriggerNode'
import { Particulate } from './Particulate'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

function PositionedNode({ pointer }) {
  const { viewport } = useThree()
  const offsetX = viewport.width < 4 ? 0 : viewport.width * 0.22

  return (
    <group position={[offsetX, 0, 0]}>
      <TriggerNode pointer={pointer} />
    </group>
  )
}

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return !!(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
  } catch {
    return false
  }
}

export function WireCanvas() {
  const reducedMotion = usePrefersReducedMotion()
  const containerRef = useRef(null)
  const pointer = useRef({ x: 0, y: 0 })
  const intersectingRef = useRef(true)
  const [webglOk, setWebglOk] = useState(true)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    setWebglOk(hasWebGL())
  }, [])

  useEffect(() => {
    function onPointerMove(e) {
      const rect = containerRef.current?.getBoundingClientRect()
      if (!rect) return
      pointer.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      pointer.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1
    }
    window.addEventListener('pointermove', onPointerMove)
    return () => window.removeEventListener('pointermove', onPointerMove)
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const io = new IntersectionObserver(
      ([entry]) => {
        intersectingRef.current = entry.isIntersecting
        setVisible(entry.isIntersecting && !document.hidden)
      },
      { threshold: 0 },
    )
    io.observe(el)

    function onVisibilityChange() {
      setVisible(intersectingRef.current && !document.hidden)
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [])

  if (reducedMotion || !webglOk) return null

  return (
    <div ref={containerRef} aria-hidden="true" className="pointer-events-none absolute inset-0">
      <Canvas
        dpr={[1, 2]}
        frameloop={visible ? 'always' : 'never'}
        camera={{ position: [0, 0, 5], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.7} />
        <pointLight position={[3, 2, 5]} intensity={1.4} color="#FFB03A" />
        <Suspense fallback={null}>
          <PositionedNode pointer={pointer} />
          <Particulate />
        </Suspense>
      </Canvas>
    </div>
  )
}
