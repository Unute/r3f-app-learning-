import React from 'react'
import { useState, Suspense, useRef } from 'react'
import { a, useSpring } from '@react-spring/three'
import ModelCar from '../ModelCar'
import Loader from '../Loader'
import { useFrame } from '@react-three/fiber'
import { useMemo } from 'react'


const BouncyBox = React.memo(({ positionCar = [0, -1.5, 0] }) => {
  const [active, setActive] = useState(false)
  // const { camera } = useThree()
  const meshRef = useRef();

  /* const { cameraPos, cameraLook } = useSpring({
    cameraPos: active ? [2, 1, 3] : [1, 2, 10],
    cameraLook: active ? [0, -1, 0] : [0, 0, 0],
    config: { tension: 500, friction: 100 }
  }) */

  const memoizedPosition = useMemo(() => positionCar, [positionCar]);

  const { position, rotation } = useSpring({ /* scale,  */
    // scale: active ? 1.3 : 1,
    position: active
      ? [memoizedPosition[0], memoizedPosition[1] + 0.3, memoizedPosition[2]]
      : positionCar,
    rotation: active ? [0, -Math.PI / 6, 0] : [0, 0, 0],
    config: { tension: 100, friction: 15 }
  })

  useFrame((state) => {
    // camera.position.set(...cameraPos.get())
    // camera.lookAt(...cameraLook.get())

    if (meshRef.current) {
      const pulseFactor = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.1
      const clickFactor = active ? 1.3 : 1

      meshRef.current.scale.setScalar(pulseFactor * clickFactor)
    }
  })
  return (
    <a.mesh
      ref={meshRef}
      // scale={scale}
      position={position}
      rotation={rotation}
      onClick={() => setActive(!active)}
    >
      <Suspense fallback={<Loader />}> {/* асинхронная загрузка 3д модели */}
        <ModelCar position={[0, 0, 0]} scale={[0.75, 0.75, 0.75]} />
      </Suspense>
    </a.mesh>
  )
})

export default BouncyBox