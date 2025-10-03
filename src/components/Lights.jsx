import React from 'react'
import { useRef } from 'react'
import { useHelper } from '@react-three/drei'
import * as THREE from 'three'

function Lights() {
  const directionalLightRef = useRef();
  useHelper(directionalLightRef, THREE.DirectionalLightHelper, 1, 'red')
  
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight ref={directionalLightRef} intensity={1} position={[5, 5, 5]} castShadow />
    </>
  )
}

export default Lights