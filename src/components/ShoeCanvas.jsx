import React, { useRef, useLayoutEffect, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useGLTF, Environment, ContactShadows, Float } from '@react-three/drei'
import * as THREE from 'three'

function ShoeModel({ colors, scrollProgress, isMobile }) {
  const { scene } = useGLTF('/shoe-opt.glb')
  const groupRef = useRef()

  // Clone scene and materials once to avoid mutating global GLTF cache or disposing active materials
  const clonedScene = React.useMemo(() => {
    const cloned = scene.clone(true)
    cloned.traverse((child) => {
      if (child.isMesh && child.material) {
        child.material = child.material.clone()
      }
    })
    return cloned
  }, [scene])

  // Update colors on cloned materials without recreating or disposing live materials
  useLayoutEffect(() => {
    clonedScene.traverse((child) => {
      if (child.isMesh && child.material) {
        const mat = child.material
        const matName = (mat.name || child.name || '').toLowerCase()

        if (matName.includes('lace') || matName.includes('string')) {
          mat.color.set(colors.laces)
        } else if (matName.includes('sole') || matName.includes('bottom') || matName.includes('rubber')) {
          mat.color.set(colors.sole)
        } else if (matName.includes('logo') || matName.includes('tag') || matName.includes('stripe')) {
          mat.color.set(colors.details)
        } else {
          mat.color.set(colors.mesh)
        }
        mat.needsUpdate = true
      }
    })
  }, [clonedScene, colors])

  // Continuous frame updates based on scroll
  useFrame(() => {
    if (!groupRef.current) return

    const sp = scrollProgress.current

    // Interpolate rotation
    const targetRotX = THREE.MathUtils.lerp(0.15, Math.PI * 0.35, sp)
    const targetRotY = THREE.MathUtils.lerp(-0.4, Math.PI * 2.2 + 0.4, sp)
    const targetRotZ = THREE.MathUtils.lerp(0, -0.25, sp)

    // Adjust position dynamically so model stays tastefully framed on right side
    const startX = isMobile ? 0 : 1.3
    const midX = isMobile ? 0 : -1.2

    const targetPosX = THREE.MathUtils.lerp(startX, midX, Math.sin(sp * Math.PI))
    const targetPosY = THREE.MathUtils.lerp(-0.2, 0.1, sp)
    const targetPosZ = THREE.MathUtils.lerp(0, 0.2, sp)

    // Smooth dampening
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.08)
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.08)
    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetRotZ, 0.08)

    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetPosX, 0.08)
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetPosY, 0.08)
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetPosZ, 0.08)
  })

  const baseScale = isMobile ? 1.8 : 2.5

  return (
    <group ref={groupRef} scale={[baseScale, baseScale, baseScale]}>
      {/* Sleek ultra-clear acrylic display case box around shoe */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.8, 1.1, 1.1]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transmission={0.99}
          opacity={1}
          transparent={true}
          roughness={0.02}
          ior={1.2}
          thickness={0.05}
          reflectivity={0.9}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </mesh>

      {/* Case metallic subtle base */}
      <mesh position={[0, -0.54, 0]}>
        <boxGeometry args={[1.82, 0.04, 1.12]} />
        <meshStandardMaterial color="#262626" roughness={0.2} metalness={0.9} />
      </mesh>

      {/* The actual Shoe GLTF model - scaled prominent and clear */}
      <primitive object={clonedScene} scale={1.25} position={[0, -0.1, 0]} />
    </group>
  )
}

export default function ShoeCanvas({ colors, scrollProgress }) {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0">
      <Canvas
        camera={{ position: [0, 0, 5], fov: isMobile ? 50 : 40 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[10, 10, 5]} intensity={2.0} castShadow />
        <directionalLight position={[-10, -10, -5]} intensity={0.6} color="#60a5fa" />
        <spotLight position={[0, 10, 0]} intensity={1.5} angle={0.6} penumbra={0.8} />

        <React.Suspense fallback={null}>
          <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
            <ShoeModel colors={colors} scrollProgress={scrollProgress} isMobile={isMobile} />
          </Float>
          <Environment preset="city" />
        </React.Suspense>

        <ContactShadows
          position={[0, -1.8, 0]}
          opacity={0.5}
          scale={10}
          blur={2}
          far={4}
        />
      </Canvas>
    </div>
  )
}

useGLTF.preload('/shoe-opt.glb')
