import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei'

function Sculpture() {
  const group = useRef()
  const core = useRef()

  useFrame(({ pointer }) => {
    group.current.rotation.y += ((pointer.x * 0.28) - group.current.rotation.y) * 0.035
    group.current.rotation.x += ((-pointer.y * 0.22) - group.current.rotation.x) * 0.035
    core.current.rotation.z += 0.0007
  })

  return (
    <group ref={group}>
      <Float speed={1.3} rotationIntensity={0.14} floatIntensity={0.28}>
        <mesh ref={core}>
          <icosahedronGeometry args={[1.32, 5]} />
          <MeshDistortMaterial color="#b9f36b" roughness={0.24} metalness={0.74} distort={0.36} speed={1.6} />
        </mesh>
        <mesh rotation={[0.8, 0.2, 0.25]} scale={1.57}>
          <torusGeometry args={[1, 0.012, 8, 160]} />
          <meshStandardMaterial color="#e9e9df" metalness={0.88} roughness={0.22} />
        </mesh>
        <mesh rotation={[1.5, 0.2, -0.5]} scale={1.82}>
          <torusGeometry args={[1, 0.008, 8, 160]} />
          <meshStandardMaterial color="#b9f36b" metalness={0.72} roughness={0.32} />
        </mesh>
        <mesh position={[0.94, 0.88, 0.52]}>
          <sphereGeometry args={[0.075, 24, 24]} />
          <meshBasicMaterial color="#f0ffb3" />
        </mesh>
      </Float>
      <Sparkles count={45} scale={4.6} size={2.2} speed={0.24} color="#b9f36b" opacity={0.52} />
    </group>
  )
}

export default function Scene3D() {
  return (
    <div className="hero-scene" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 5.2], fov: 40 }} dpr={[1, 1.4]} gl={{ antialias: true, alpha: true }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.72} />
          <pointLight position={[4, 3, 5]} intensity={46} color="#d9ff9d" />
          <pointLight position={[-4, -2, 3]} intensity={20} color="#e9e9df" />
          <Sculpture />
        </Suspense>
      </Canvas>
      <div className="scene-caption"><span>FIG. 01</span><span>INTELLIGENCE IN MOTION</span></div>
      <div className="scene-crosshair" />
    </div>
  )
}
