import React from 'react'


const Sphere = () => {
  return (
    <mesh castShadow position={[-2, 2, 3]}>
      <sphereGeometry args={[0.8, 32, 32]} />
      <meshPhysicalMaterial
        color='green'
        metalness={0.1}
        roughness={0.3}
        clearcoat={0.1}
        clearcoatRoughness={0.5}
      />
    </mesh>
  )
}

export default Sphere