'use client'
import { useEffect, useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

function ParticleField() {
  const ref = useRef<THREE.Points>(null!)
  const mouse = useRef({ x: 0, y: 0 })

  const { camera } = useThree()
  camera.position.z = 30

  const [positions, colors] = useMemo(() => {
    const count = 1400
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 130
      pos[i * 3 + 1] = (Math.random() - 0.5) * 90
      pos[i * 3 + 2] = (Math.random() - 0.5) * 65
      const t = Math.random()
      // Blue to cyan to violet palette
      if (t < 0.33) {
        col[i*3] = 0.14; col[i*3+1] = 0.39; col[i*3+2] = 0.93 // primary blue
      } else if (t < 0.66) {
        col[i*3] = 0.05; col[i*3+1] = 0.65; col[i*3+2] = 0.97 // cyan
      } else {
        col[i*3] = 0.49; col[i*3+1] = 0.23; col[i*3+2] = 0.93 // violet
      }
    }
    return [pos, col]
  }, [])

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 0.5
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 0.5
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    ref.current.rotation.y = t * 0.03 + mouse.current.x * 0.3
    ref.current.rotation.x = t * 0.01 + mouse.current.y * 0.2
  })

  return (
    <Points ref={ref} positions={positions} colors={colors} stride={3}>
      <PointMaterial
        size={0.2}
        vertexColors
        transparent
        opacity={0.65}
        sizeAttenuation
      />
    </Points>
  )
}

function TorusRings() {
  const r1 = useRef<THREE.Mesh>(null!)
  const r2 = useRef<THREE.Mesh>(null!)
  const r3 = useRef<THREE.Mesh>(null!)

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    r1.current.rotation.x = t * 0.4
    r1.current.rotation.y = t * 0.2
    r2.current.rotation.z = t * 0.3
    r2.current.rotation.x = t * 0.15
    r3.current.rotation.y = t * 0.25
    r3.current.rotation.z = t * 0.1
  })

  return (
    <>
      <mesh ref={r1} position={[20, 0, -10]}>
        <torusGeometry args={[8, 0.15, 16, 120]} />
        <meshBasicMaterial color={0x2563EB} transparent opacity={0.14} wireframe />
      </mesh>
      <mesh ref={r2} position={[-25, 5, -20]}>
        <torusGeometry args={[12, 0.08, 16, 120]} />
        <meshBasicMaterial color={0x38BDF8} transparent opacity={0.07} wireframe />
      </mesh>
      <mesh ref={r3} position={[5, -15, -30]}>
        <torusGeometry args={[18, 0.06, 16, 80]} />
        <meshBasicMaterial color={0x7C3AED} transparent opacity={0.05} wireframe />
      </mesh>
    </>
  )
}

export default function ThreeBackground() {
  return (
    <div style={{
      position: 'fixed', inset: 0,
      pointerEvents: 'none', zIndex: 0, opacity: 0.45,
    }}>
      <Canvas
        camera={{ position: [0, 0, 30], fov: 60 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
      >
        <ParticleField />
        <TorusRings />
      </Canvas>
    </div>
  )
}
