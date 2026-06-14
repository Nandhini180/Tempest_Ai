'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMemo, useRef } from 'react'

function CinematicCommandCore() {
  const group = useRef<THREE.Group>(null!)
  const ringA = useRef<THREE.Mesh>(null!)
  const ringB = useRef<THREE.Mesh>(null!)
  const shardA = useRef<THREE.Mesh>(null!)
  const shardB = useRef<THREE.Mesh>(null!)
  const particles = useMemo(() => {
    const count = 90
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const radius = 2.4 + Math.random() * 5.2
      const angle = Math.random() * Math.PI * 2
      positions[i * 3] = Math.cos(angle) * radius
      positions[i * 3 + 1] = (Math.random() - 0.5) * 3.8
      positions[i * 3 + 2] = Math.sin(angle) * radius - 1.6
    }
    return positions
  }, [])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    group.current.rotation.y = t * 0.18
    group.current.rotation.x = Math.sin(t * 0.42) * 0.1
    ringA.current.rotation.z = t * 0.24
    ringB.current.rotation.x = Math.sin(t * 0.35) * 0.25
    ringB.current.rotation.z = -t * 0.16
    shardA.current.position.x = Math.sin(t * 0.8) * 0.16 - 1.25
    shardB.current.position.x = Math.cos(t * 0.72) * 0.14 + 1.35
  })

  return (
    <group position={[1.4, -0.05, 0]}>
      <group ref={group}>
        <mesh rotation={[0.55, 0.2, -0.42]} position={[0, 0, 0]}>
          <dodecahedronGeometry args={[1.55, 0]} />
          <meshPhysicalMaterial
            color="#ecfeff"
            roughness={0.18}
            metalness={0.36}
            transmission={0.18}
            thickness={0.7}
            transparent
            opacity={0.78}
            emissive="#69e7ff"
            emissiveIntensity={0.18}
          />
        </mesh>
        <mesh ref={shardA} rotation={[0.12, 0.1, -0.82]} position={[-1.25, 0.25, 0.45]}>
          <boxGeometry args={[2.6, 0.16, 0.16]} />
          <meshStandardMaterial color="#69e7ff" emissive="#0ea5e9" emissiveIntensity={0.85} roughness={0.24} metalness={0.55} />
        </mesh>
        <mesh ref={shardB} rotation={[0.08, 0.04, -0.58]} position={[1.35, -0.38, -0.15]}>
          <boxGeometry args={[3.35, 0.14, 0.14]} />
          <meshStandardMaterial color="#2dd4bf" emissive="#14b8a6" emissiveIntensity={0.65} roughness={0.22} metalness={0.6} />
        </mesh>
        <mesh rotation={[0.15, 0.8, 0.2]} position={[0, 0, 0]}>
          <icosahedronGeometry args={[2.7, 0]} />
          <meshBasicMaterial color="#a7f3ff" wireframe transparent opacity={0.16} />
        </mesh>
      </group>

      <group>
        <mesh ref={ringA} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[3.2, 0.025, 8, 96]} />
          <meshBasicMaterial color="#14b8a6" transparent opacity={0.36} />
        </mesh>
        <mesh ref={ringB} rotation={[1.05, 0.15, 0.35]}>
          <torusGeometry args={[4.4, 0.018, 8, 120]} />
          <meshBasicMaterial color="#69e7ff" transparent opacity={0.2} />
        </mesh>
        <mesh rotation={[0.5, 0.85, 0.2]}>
          <torusGeometry args={[5.6, 0.014, 8, 120]} />
          <meshBasicMaterial color="#2563eb" transparent opacity={0.15} />
        </mesh>
      </group>

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={particles.length / 3} array={particles} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial size={0.034} color="#dffcff" transparent opacity={0.58} sizeAttenuation />
      </points>
    </group>
  )
}

export default function HeroCinematicScene() {
  return (
    <div className="hero-cinematic-scene" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 9], fov: 45 }}
        dpr={[1, 1]}
        gl={{ alpha: true, antialias: false, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.35} />
        <pointLight position={[4, 4, 5]} intensity={2.4} color="#dffcff" />
        <pointLight position={[-4, -2, 4]} intensity={1.5} color="#14b8a6" />
        <spotLight position={[0, 5, 3]} angle={0.5} penumbra={0.7} intensity={1.8} color="#69e7ff" />
        <CinematicCommandCore />
      </Canvas>
    </div>
  )
}
