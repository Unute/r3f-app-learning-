import React from 'react'
import { Environment, Float } from '@react-three/drei'


function PrettyScene() {
  return (
    <>
      <Environment preset="city" /> {/* background={true} */}
      <ambientLight intensity={0.3} />
      {/*       <Float speed={2} rotationIntensity={2} floatIntensity={1}>
        <Box color={'hotpink'} aniamation={false} position={[0, -0.6, 0]} isActive={false} />
      </Float> */}
    </>
  )
}
export default PrettyScene