import React from 'react'
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

function Box({ position, color, isActive, aniamation }) {
  const meshRef = useRef()

  useFrame((state, dt) => {
    if (!meshRef.current) return;
    if (aniamation) {
      meshRef.current.rotation.x += dt
      meshRef.current.rotation.y += dt * 0.6
    }
  })

  return (
    <mesh ref={meshRef} castShadow position={position}>
      <boxGeometry />
      {isActive ? (
        <meshMatcapMaterial color={color}
          transparent={true}
          opacity={0.9}
          side={2}
          flatShading={false}
          wireframe={false}
          fog={true}
          toneMapped={true}
        />
      ) :
        (
          <meshStandardMaterial color={color} />
        )}
    </mesh>
  )
}

export default Box