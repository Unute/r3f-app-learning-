import React from 'react'
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

const Torus = () => {
  const meshRef = useRef();

  useFrame((state, dt) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += dt
    meshRef.current.rotation.y += dt
  })

  return (
    <mesh castShadow ref={meshRef} position={[4, 2, 3]}>
      <torusGeometry />
      <meshMatcapMaterial
        color='rgba(27, 173, 192, 1)'
        transparent={true}
        opacity={0.9}
        side={2}
        flatShading={false}
        wireframe={false}
        fog={true}
        toneMapped={true}
      />
    </mesh>
  )
}

export default Torus