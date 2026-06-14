'use client'
import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function FloatingRing({ position, color, speed = 1 }: { position: [number,number,number], color: string, speed?: number }) {
  const mesh = useRef<THREE.Mesh>(null!)
  useFrame(({ clock }) => {
    mesh.current.rotation.x = clock.getElapsedTime() * speed * 0.4
    mesh.current.rotation.y = clock.getElapsedTime() * speed * 0.3
  })
  return (
    <mesh ref={mesh} position={position}>
      <torusKnotGeometry args={[1.15, 0.04, 80, 8]} />
      <meshBasicMaterial color={color} transparent opacity={0.16} />
    </mesh>
  )
}

function IcosahedronFloat({ position }: { position: [number,number,number] }) {
  const mesh = useRef<THREE.Mesh>(null!)
  useFrame(({ clock }) => {
    mesh.current.rotation.x = clock.getElapsedTime() * 0.3
    mesh.current.rotation.z = clock.getElapsedTime() * 0.2
  })
  return (
    <mesh ref={mesh} position={position}>
      <icosahedronGeometry args={[1.5, 0]} />
      <meshBasicMaterial color={0x69e7ff} transparent opacity={0.13} wireframe />
    </mesh>
  )
}

export default function ServicesScene() {
  return (
    <div style={{
      position: 'absolute', inset: 0,
      pointerEvents: 'none', zIndex: 0, opacity: 0.42,
    }}>
      <Canvas camera={{ position: [0, 0, 10], fov: 50 }} dpr={[1, 1]} gl={{ alpha: true, antialias: false, powerPreference: 'high-performance' }}>
        <ambientLight intensity={0.3} />
        <FloatingRing position={[-6, 3, -2]} color="#14b8a6" speed={0.8} />
        <FloatingRing position={[7, -2, -3]} color="#69e7ff" speed={1.1} />
        <IcosahedronFloat position={[5, 4, -2]} />
      </Canvas>
    </div>
  )
}
