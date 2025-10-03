import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'

const ModelCar = React.memo((props) => {
  const meshRef = useRef()
  const { scene } = useGLTF("/police_car/scene.gltf")

  // ✅ Улучшенная мемоизация клонированной сцены
  const clonedScene = useMemo(() => {
    const cloned = scene.clone()
    cloned.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true
        child.receiveShadow = true
        // ✅ Оптимизируем геометрию если необходимо
        if (child.geometry) {
          child.geometry.computeBoundingSphere()
        }
      }
    })
    return cloned
  }, [scene])

  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.3
  })

  return <primitive ref={meshRef} object={clonedScene} {...props} />
})

export default ModelCar