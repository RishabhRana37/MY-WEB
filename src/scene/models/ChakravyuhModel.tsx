import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ModelProps {
  reducedMotion: boolean;
}

export const ChakravyuhModel: React.FC<ModelProps> = ({ reducedMotion }) => {
  const globeRef = useRef<THREE.Mesh>(null);
  const vortexRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.45;
    }
    if (vortexRef.current) {
      vortexRef.current.rotation.y -= delta * 1.4;
    }
  });

  return (
    <group position={[0, 0.08, 0]}>
      {/* Server / Telemetry Pedestal */}
      <mesh position={[0, 0.25, 0]} castShadow>
        <cylinderGeometry args={[0.55, 0.65, 0.5, 8]} />
        <meshStandardMaterial color="#111827" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.52, 0]}>
        <cylinderGeometry args={[0.48, 0.48, 0.04, 24]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={1.2}
        />
      </mesh>

      {/* Holographic Wireframe Globe */}
      <mesh ref={globeRef} position={[0, 1.15, 0]}>
        <icosahedronGeometry args={[0.46, 2]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={1.1}
          wireframe
        />
      </mesh>

      {/* Cyclone Vortex Rings */}
      <group ref={vortexRef} position={[0, 1.15, 0]}>
        {[0.58, 0.72].map((r, i) => (
          <mesh key={i} rotation={[Math.PI / 2.4 + i * 0.3, i * 0.5, 0]}>
            <torusGeometry args={[r, 0.015, 8, 40]} />
            <meshStandardMaterial
              color="#22d3ee"
              emissive="#22d3ee"
              emissiveIntensity={1.8}
              toneMapped={false}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
};
