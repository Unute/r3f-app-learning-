import { Canvas } from "@react-three/fiber"
import React from "react"
import { OrbitControls, ContactShadows, Float } from '@react-three/drei'
import './App.css'
import { Suspense, useEffect, useState } from "react"
import PrettyScene from "./components/PrettyScene"
import Overlay from "./components/UI/Overlay"
import Loader from "./components/Loader"
import BouncyBox from "./components/Animation/BouncyBox"
import { useThree } from "@react-three/fiber"
import { Bounds, Center } from "@react-three/drei"
import { useGLTF } from "@react-three/drei"
import PlaneR3f from "./components/Plane"
import { useMemo } from "react"
import Box from "./components/Box"
import Lights from "./components/Lights"
import { Physics, RigidBody } from "@react-three/rapier"
// import { FirstPersonControls } from "@react-three/drei"

import {
  EffectComposer,
  Bloom,
  ChromaticAberration,
  DepthOfField,
  Noise,
  Vignette,
  SSAO,
  Outline,
  SMAA
} from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'


const AdaptiveCamera = React.memo(() => {
  const { camera, size } = useThree()

  useEffect(() => {
    const isMobile = size.width < 768
    const isTablet = size.width >= 768 && size.width < 1024
    const isSmall = size.width < 480

    // ✅ Используем объект для конфигурации камеры
    const cameraConfig = {
      small: { position: [2, 4, 15], fov: 60 },
      mobile: { position: [1.5, 3, 12], fov: 55 },
      tablet: { position: [1.2, 2.5, 11], fov: 50 },
      desktop: { position: [1, 2, 10], fov: 50 }
    }

    let config
    if (isSmall) config = cameraConfig.small
    else if (isMobile) config = cameraConfig.mobile
    else if (isTablet) config = cameraConfig.tablet
    else config = cameraConfig.desktop

    camera.position.set(...config.position)
    camera.fov = config.fov
    camera.updateProjectionMatrix()
  }, [size.width, size.height, camera])

  return null
})


function App() {
  const [showTooltip, setShowTooltip] = useState(true)

  const carPositions = useMemo(() => [
    [-4, -1.5, -4], [-4, -1.5, 0], [-4, -1.5, 4],
    [0, -1.5, -4], [0, -1.5, 0], [0, -1.5, 4],
    [4, -1.5, -4], [4, -1.5, 0], [4, -1.5, 4],
  ], [])

  const canvasSettings = useMemo(() => ({
    shadows: true,
    gl: {
      antialias: false,
      stencil: false,
      depth: true,
      alpha: false

      // powerPreference: "high-performance", // ✅ Для лучшей производительности
    },
    // frameloop: "demand",
    camera: { fov: 50, near: 0.1, far: 1000 },
    dpr: [1, 1.2] // ✅ Ограничиваем DPR для мобильных устройств
  }), [])

  return (
    <div className="app-container">
      <header className="header">
        <h1>3D Сцена</h1>
        <p>Интерактивный куб с тенями</p>
      </header>
      <main className="canvas-container">
        <Overlay showTooltip={showTooltip} setShowTooltip={setShowTooltip} />
        <Canvas
          className="canvas"
          {...canvasSettings}
        >
          <color attach="background" args={['rgba(189, 189, 189, 1)']} />
          <AdaptiveCamera />

          {/* <Lights /> */}
          {/* <Interactive /> */}
          {/* <SphereGeo /> */}
          {/* <Torus /> */}
          {/* <Suspense fallback={null}>
            {carPositions.map((position, index) => (
              <BouncyBox positionCar={position} key={index} />
            ))}
          </Suspense> */}
          {/* <BouncyBox positionCar={carPositions[0]} key={0} /> */}
          <Physics gravity={[0, -9.81, 0]} debug={true}>
            <RigidBody
              type="dynamic"
              colliders="cuboid"
              position={[0, 1, 0]}
              restitution={0.8}
              friction={0.5}
            >
              <Box color={'purple'} isActive={false} position={[0, 1, 0]} />
            </RigidBody>

            <RigidBody type="fixed" colliders="cuboid">
              <PlaneR3f />
            </RigidBody>

            {/* {carPositions.map((position, index) => (
              <RigidBody
                key={index}
                type="dynamic"
                colliders="cuboid"
                position={[position[0], position[1] + 5, position[2]]}
                restitution={0.6}
                friction={0.3}
              >
                <Box
                  color={index % 2 === 0 ? 'orange' : 'cyan'}
                  isActive={false}
                  aniamation={false}
                />

              </RigidBody>
            ))} */}

          </Physics>

          <PrettyScene /> {/* освещение */}
          <ContactShadows position={[0, -1.45, 0]} opacity={0.7} blur={0.5} scale={10} /> {/* тени */}
          <OrbitControls enableDamping minDistance={5} target={[0, -1, 0]} />
          {/* <FirstPersonControls lookSpeed={0.1} movementSpeed={5} /> */}

          <EffectComposer multisampling={5}>
            {/* <SMAA /> */}

            {/* Эффект свечения */}
            {/* <Bloom 
              intensity={1.5}
              luminanceThreshold={0.3}
              luminanceSmoothing={0.9}
              blendFunction={BlendFunction.ADD}
            /> */}

            <DepthOfField 
              focusDistance={0.05}
              focalLength={0.02}
              bokehScale={2}
            />

            {/* Виньетирование */}
            <Vignette
              eskil={false}
              offset={0.3}
              darkness={0.6}
            />

            {/* Шум */}
            <Noise 
              opacity={0.125}
            />

            {/* Хроматическая аберрация */}
            <ChromaticAberration 
              offset={[0.002, 0.002]}
            />
          </EffectComposer>

        </Canvas>
      </main>
    </div>
  )
}

useGLTF.preload('/police_car/scene.gltf')

export default App
