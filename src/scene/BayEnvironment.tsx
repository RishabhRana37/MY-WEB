import React, { useMemo, useRef } from 'react';
import { ContactShadows, Environment, Grid, Lightformer } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { QualityTier } from '../data/portfolio';

interface BayEnvironmentProps {
  quality: QualityTier;
  reducedMotion: boolean;
}

export const BayEnvironment: React.FC<BayEnvironmentProps> = ({ quality, reducedMotion }) => {
  const particlesRef = useRef<THREE.Points>(null);

  const particlePositions = useMemo(() => {
    const count = quality === 'low' ? 60 : quality === 'balanced' ? 140 : 220;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 1] = Math.random() * 6 + 0.3;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 22;
    }
    return positions;
  }, [quality]);

  useFrame((_, delta) => {
    if (reducedMotion || !particlesRef.current) return;
    particlesRef.current.rotation.y += delta * 0.015;
  });

  return (
    <>
      <color attach="background" args={['#0a0e14']} />
      <fog attach="fog" args={['#0a0e14', 14, 34]} />

      {/* Procedural HDRI Environment for realistic PBR reflections */}
      <Environment resolution={quality === 'low' ? 128 : 256}>
        <group rotation={[-Math.PI / 3, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#e6edf3"
            scale={[12, 2, 1]}
            position={[0, 6, -4]}
          />
          <Lightformer
            form="rect"
            intensity={1.5}
            color="#22d3ee"
            scale={[10, 1.2, 1]}
            position={[-6, 3, 2]}
            rotation={[0, Math.PI / 2, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.2}
            color="#38bdf8"
            scale={[10, 1.2, 1]}
            position={[6, 3, 2]}
            rotation={[0, -Math.PI / 2, 0]}
          />
        </group>
      </Environment>

      {/* Key & Fill Lighting */}
      <ambientLight intensity={0.28} color="#cbd5e1" />
      <directionalLight
        position={[6, 10, 6]}
        intensity={1.6}
        color="#f8fafc"
        castShadow={quality !== 'low'}
        shadow-mapSize-width={quality === 'high' ? 1024 : 512}
        shadow-mapSize-height={quality === 'high' ? 1024 : 512}
        shadow-camera-near={1}
        shadow-camera-far={28}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <pointLight position={[0, 4.5, 0]} intensity={1.8} distance={14} color="#22d3ee" />

      {/* Floor & Engineering Grid */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#090d12" roughness={0.85} metalness={0.2} />
      </mesh>

      <Grid
        position={[0, -0.01, 0]}
        args={[36, 36]}
        cellSize={1}
        cellThickness={0.5}
        cellColor="#162230"
        sectionSize={4}
        sectionThickness={1}
        sectionColor="#1e3a4c"
        fadeDistance={24}
        fadeStrength={1.5}
      />

      {quality !== 'low' && (
        <ContactShadows
          position={[0, 0.002, 0]}
          opacity={0.5}
          scale={22}
          blur={2}
          far={4}
          resolution={quality === 'high' ? 512 : 256}
          color="#000000"
        />
      )}

      {/* Hangar Structural Ribs in Background */}
      {[-8, -2, 4, 10].map((z) => (
        <group key={z} position={[0, 0, z - 6]}>
          <mesh position={[-11, 3.5, 0]}>
            <boxGeometry args={[0.35, 7, 0.5]} />
            <meshStandardMaterial color="#131922" metalness={0.7} roughness={0.4} />
          </mesh>
          <mesh position={[11, 3.5, 0]}>
            <boxGeometry args={[0.35, 7, 0.5]} />
            <meshStandardMaterial color="#131922" metalness={0.7} roughness={0.4} />
          </mesh>
          <mesh position={[0, 7.1, 0]}>
            <boxGeometry args={[22.35, 0.3, 0.45]} />
            <meshStandardMaterial color="#131922" metalness={0.7} roughness={0.4} />
          </mesh>
          {/* Subtle cyan overhead strip */}
          <mesh position={[0, 6.9, 0]}>
            <boxGeometry args={[6, 0.05, 0.08]} />
            <meshStandardMaterial
              color="#22d3ee"
              emissive="#22d3ee"
              emissiveIntensity={1.4}
            />
          </mesh>
        </group>
      ))}

      {/* Subtle Floating Dust / Telemetry Motes */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          color="#22d3ee"
          transparent
          opacity={0.45}
          sizeAttenuation
        />
      </points>
    </>
  );
};
