import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ModelProps {
  reducedMotion: boolean;
}

export const DroneModel: React.FC<ModelProps> = ({ reducedMotion }) => {
  const droneRef = useRef<THREE.Group>(null);
  const rotorRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    if (droneRef.current) {
      droneRef.current.position.y = 1.25 + Math.sin(state.clock.elapsedTime * 2.1) * 0.08;
      droneRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 1.1) * 0.03;
    }
    rotorRefs.current.forEach((rotor, idx) => {
      if (rotor) {
        rotor.rotation.y += delta * (idx % 2 === 0 ? 28 : -28);
      }
    });
  });

  const armOffsets: [number, number, number, number][] = [
    [0.52, 0.04, 0.52, Math.PI / 4],
    [-0.52, 0.04, 0.52, -Math.PI / 4],
    [0.52, 0.04, -0.52, -Math.PI / 4],
    [-0.52, 0.04, -0.52, Math.PI / 4],
  ];

  const motorPositions: [number, number, number][] = [
    [0.72, 0.08, 0.72],
    [-0.72, 0.08, 0.72],
    [0.72, 0.08, -0.72],
    [-0.72, 0.08, -0.72],
  ];

  return (
    <group>
      {/* Helipad Markings on Base */}
      <mesh position={[0, 0.086, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.7, 0.78, 32]} />
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.6} />
      </mesh>

      {/* Hovering UAV */}
      <group ref={droneRef} position={[0, 1.25, 0]}>
        {/* Center Avionics Stack */}
        <mesh castShadow>
          <boxGeometry args={[0.42, 0.14, 0.54]} />
          <meshStandardMaterial color="#111827" metalness={0.6} roughness={0.4} />
        </mesh>
        {/* Top Companion Computer / GPS Puck */}
        <mesh position={[0, 0.12, -0.05]}>
          <cylinderGeometry args={[0.09, 0.09, 0.04, 16]} />
          <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.25} />
        </mesh>
        {/* Front Vision Sensor */}
        <mesh position={[0, -0.02, 0.28]}>
          <boxGeometry args={[0.2, 0.07, 0.04]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={1.8}
            toneMapped={false}
          />
        </mesh>

        {/* Carbon Arms */}
        {armOffsets.map(([x, y, z, rotY], i) => (
          <mesh key={i} position={[x * 0.5, y, z * 0.5]} rotation={[0, rotY, 0]} castShadow>
            <boxGeometry args={[0.07, 0.04, 1.05]} />
            <meshStandardMaterial color="#1f2937" metalness={0.5} roughness={0.5} />
          </mesh>
        ))}

        {/* Motors + Spinning Propellers */}
        {motorPositions.map(([x, y, z], i) => (
          <group key={i} position={[x, y, z]}>
            <mesh>
              <cylinderGeometry args={[0.07, 0.07, 0.09, 14]} />
              <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.25} />
            </mesh>
            {/* Spinning Blade */}
            <mesh
              ref={(el) => {
                rotorRefs.current[i] = el;
              }}
              position={[0, 0.06, 0]}
            >
              <boxGeometry args={[0.62, 0.012, 0.055]} />
              <meshStandardMaterial color="#cbd5e1" metalness={0.4} roughness={0.3} />
            </mesh>
            {/* Subtle Rotor Disc */}
            <mesh position={[0, 0.058, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.32, 24]} />
              <meshStandardMaterial
                color="#22d3ee"
                transparent
                opacity={0.12}
                depthWrite={false}
              />
            </mesh>
          </group>
        ))}

        {/* Landing Skids */}
        {[-0.24, 0.24].map((x, i) => (
          <group key={i} position={[x, -0.22, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 0.72, 8]} />
              <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.4} />
            </mesh>
            <mesh position={[0, 0.1, 0.16]} rotation={[0.2, 0, 0]}>
              <cylinderGeometry args={[0.015, 0.015, 0.22, 8]} />
              <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.4} />
            </mesh>
            <mesh position={[0, 0.1, -0.16]} rotation={[-0.2, 0, 0]}>
              <cylinderGeometry args={[0.015, 0.015, 0.22, 8]} />
              <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.4} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
};
