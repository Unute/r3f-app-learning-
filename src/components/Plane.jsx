import React from 'react'
import * as THREE from 'three'

const PlaneR3f = () => {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, -1.5, 0]}>
      <planeGeometry args={[10, 10]} />
      <meshStandardMaterial color="white" side={THREE.DoubleSide} />
    </mesh>
  )
}

export default PlaneR3f