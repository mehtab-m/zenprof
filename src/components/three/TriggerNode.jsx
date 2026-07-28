import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Edges } from '@react-three/drei'
import * as THREE from 'three'

export function TriggerNode({ pointer }) {
  const group = useRef(null)
  const mesh = useRef(null)

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    if (!group.current || !mesh.current) return

    group.current.position.y = Math.sin(t * 1.5) * 0.22
    mesh.current.rotation.y += delta * 0.15
    mesh.current.rotation.x += delta * 0.04

    const targetRotX = THREE.MathUtils.degToRad(12) * -pointer.current.y
    const targetRotZ = THREE.MathUtils.degToRad(12) * pointer.current.x
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetRotX, 0.06)
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, targetRotZ, 0.06)
  })

  return (
    <group ref={group}>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.3, 0]} />
        <meshStandardMaterial
          color="#131923"
          metalness={0.4}
          roughness={0.45}
          emissive="#FFB03A"
          emissiveIntensity={0.25}
        />
        <Edges color="#FFB03A" threshold={1} />
      </mesh>
    </group>
  )
}
