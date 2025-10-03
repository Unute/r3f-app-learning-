import React from 'react'
import Box from './Box'
import { useState } from 'react'

const Interactive = () => {
  const [hovered, setHovered] = useState(false);
  const [active, setActive] = useState(false);


  return (

    <mesh
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true) }}
      onPointerOut={() => { setHovered(false) }}
      onClick={() => setActive(!active)}
      scale={active ? 1.2 : 1}
    >
      <Box
        position={[1, 2, 3]}
        color={hovered ? 'gold' : 'royalblue'}
        isActive={active}
        aniamation={true}
      />
    </mesh>
  )
}

export default Interactive  