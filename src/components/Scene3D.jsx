import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, MeshDistortMaterial, Sparkles, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

function VitalSculpture({ scrollProgress }) {
  const groupRef = useRef();
  const coreRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const mx = state.pointer.x * 0.35;
    const my = state.pointer.y * 0.35;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        t * 0.18 + mx + scrollProgress.current * Math.PI * 1.2,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        my * 0.6 + Math.sin(t * 0.4) * 0.1,
        0.05
      );
    }

    if (coreRef.current) {
      const pulse = 1 + Math.sin(t * 2.2) * 0.035;
      coreRef.current.scale.setScalar(pulse);
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.25;
      ring1Ref.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.5) * 0.15;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.2;
      ring2Ref.current.rotation.y = Math.PI / 4 + Math.cos(t * 0.4) * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.7}>
        {/* Organic Vital Core */}
        <mesh ref={coreRef} castShadow>
          <icosahedronGeometry args={[1.25, 24]} />
          <MeshDistortMaterial
            color="#0B2E26"
            emissive="#08241d"
            emissiveIntensity={0.35}
            roughness={0.18}
            metalness={0.35}
            distort={0.28}
            speed={2.2}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>

        {/* Terracotta Vital Pulse Ring */}
        <mesh ref={ring1Ref}>
          <torusGeometry args={[1.95, 0.035, 32, 120]} />
          <meshStandardMaterial
            color="#D95D39"
            emissive="#D95D39"
            emissiveIntensity={0.45}
            roughness={0.25}
            metalness={0.7}
          />
        </mesh>

        {/* Champagne Emerald Orbit Ring */}
        <mesh ref={ring2Ref}>
          <torusGeometry args={[2.3, 0.02, 24, 120]} />
          <meshStandardMaterial color="#8AA89E" roughness={0.2} metalness={0.85} />
        </mesh>

        {/* Orbiting Glass Satellites */}
        {[
          [2.1, 0.8, 0.4, 0.16],
          [-2.0, -0.6, 0.9, 0.12],
          [0.5, 1.9, -1.2, 0.14],
        ].map(([x, y, z, r], idx) => (
          <mesh key={idx} position={[x, y, z]}>
            <sphereGeometry args={[r, 24, 24]} />
            <meshPhysicalMaterial
              color={idx === 0 ? '#D95D39' : '#F7F5F0'}
              roughness={0.08}
              metalness={0.1}
              transmission={0.65}
              thickness={0.5}
            />
          </mesh>
        ))}
      </Float>

      <Sparkles count={45} scale={6} size={2.2} speed={0.35} color="#D95D39" opacity={0.45} />
    </group>
  );
}

export default function Scene3D({ scrollProgress }) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0, 0, 6.2], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.75} />
      <directionalLight position={[6, 8, 5]} intensity={1.8} color="#fff7ed" />
      <pointLight position={[-5, -4, 3]} intensity={1.2} color="#D95D39" />
      <Environment preset="city" />
      <VitalSculpture scrollProgress={scrollProgress} />
      <ContactShadows position={[0, -2.5, 0]} opacity={0.28} scale={8} blur={2.4} far={4} color="#0B2E26" />
    </Canvas>
  );
}
