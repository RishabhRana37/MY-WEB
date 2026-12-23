import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ModelProps {
  reducedMotion: boolean;
}

export const AppliedMLModel: React.FC<ModelProps> = ({ reducedMotion }) => {
  const barsRef = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state) => {
    if (reducedMotion) return;
    barsRef.current.forEach((bar, i) => {
      if (bar) {
        const s = 0.5 + Math.abs(Math.sin(state.clock.elapsedTime * 3 + i * 0.7)) * 1.1;
        bar.scale.y = s;
      }
    });
  });

  const screenAngles: [number, number, number, number][] = [
    [-0.65, 1.05, 0.15, 0.38],
    [0, 1.1, 0, 0],
    [0.65, 1.05, 0.15, -0.38],
  ];

  return (
    <group position={[0, 0.08, 0]}>
      {/* Edge-AI Console Base */}
      <mesh position={[0, 0.3, 0]} castShadow>
        <boxGeometry args={[1.3, 0.6, 0.65]} />
        <meshStandardMaterial color="#111827" metalness={0.75} roughness={0.35} />
      </mesh>

      {/* 3 Holographic Diagnostic Displays */}
      {screenAngles.map(([x, y, z, rotY], i) => (
        <group key={i} position={[x, y, z]} rotation={[0, rotY, 0]}>
          <mesh>
            <boxGeometry args={[0.52, 0.68, 0.03]} />
            <meshStandardMaterial
              color="#0b1926"
              emissive="#22d3ee"
              emissiveIntensity={0.25}
              transparent
              opacity={0.85}
            />
          </mesh>
          <mesh position={[0, 0.32, 0.02]}>
            <boxGeometry args={[0.46, 0.025, 0.01]} />
            <meshStandardMaterial
              color="#22d3ee"
              emissive="#22d3ee"
              emissiveIntensity={2}
              toneMapped={false}
            />
          </mesh>
        </group>
      ))}

      {/* Pulsing ML Telemetry Bars on Center Console */}
      {[-0.2, -0.1, 0, 0.1, 0.2].map((bx, i) => (
        <mesh
          key={i}
          ref={(el) => {
            barsRef.current[i] = el;
          }}
          position={[bx, 0.78, 0.22]}
        >
          <boxGeometry args={[0.05, 0.28, 0.05]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={1.6}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
};
