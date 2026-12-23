import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ModelProps {
  reducedMotion: boolean;
}

export const RoverModel: React.FC<ModelProps> = ({ reducedMotion }) => {
  const lidarRef = useRef<THREE.Mesh>(null);
  const mastRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    if (lidarRef.current) {
      lidarRef.current.rotation.y += delta * 4.5;
    }
    if (mastRef.current) {
      mastRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.25;
    }
  });

  const wheelPositions: [number, number, number][] = [
    [-0.78, 0.34, 0.85],
    [-0.84, 0.34, 0],
    [-0.78, 0.34, -0.85],
    [0.78, 0.34, 0.85],
    [0.84, 0.34, 0],
    [0.78, 0.34, -0.85],
  ];

  return (
    <group position={[0, 0.08, 0]}>
      {/* Martian Test Terrain Patch */}
      <mesh position={[0, 0.03, 0]} receiveShadow>
        <cylinderGeometry args={[1.48, 1.54, 0.06, 32]} />
        <meshStandardMaterial color="#3b2319" roughness={0.95} metalness={0.05} />
      </mesh>
      {/* Small Mars Rocks */}
      {[
        [0.95, 0.1, 0.45, 0.14],
        [-1.05, 0.09, -0.5, 0.12],
        [0.45, 0.08, -1.05, 0.1],
      ].map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]} castShadow>
          <dodecahedronGeometry args={[r, 0]} />
          <meshStandardMaterial color="#523124" roughness={0.95} />
        </mesh>
      ))}

      {/* 6 Wheels + Hubs */}
      {wheelPositions.map((pos, idx) => (
        <group key={idx} position={pos}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.25, 0.25, 0.18, 20]} />
            <meshStandardMaterial color="#181c22" roughness={0.85} metalness={0.2} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.13, 0.13, 0.2, 14]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.25} />
          </mesh>
        </group>
      ))}

      {/* Rocker-Bogie Suspension Struts */}
      {[-0.68, 0.68].map((x, idx) => (
        <group key={idx}>
          <mesh position={[x, 0.52, 0.4]} rotation={[0.45, 0, 0]}>
            <boxGeometry args={[0.06, 0.06, 0.95]} />
            <meshStandardMaterial color="#64748b" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[x, 0.52, -0.4]} rotation={[-0.45, 0, 0]}>
            <boxGeometry args={[0.06, 0.06, 0.95]} />
            <meshStandardMaterial color="#64748b" metalness={0.8} roughness={0.3} />
          </mesh>
        </group>
      ))}

      {/* Main Chassis Body */}
      <mesh position={[0, 0.72, 0]} castShadow>
        <boxGeometry args={[1.05, 0.34, 1.55]} />
        <meshStandardMaterial color="#1e293b" metalness={0.75} roughness={0.3} />
      </mesh>
      {/* Top Carbon Deck */}
      <mesh position={[0, 0.91, -0.05]} castShadow>
        <boxGeometry args={[0.96, 0.05, 1.35]} />
        <meshStandardMaterial color="#0f172a" metalness={0.4} roughness={0.6} />
      </mesh>

      {/* Cyan Telemetry Accent Strip */}
      <mesh position={[0, 0.74, 0.78]}>
        <boxGeometry args={[0.7, 0.05, 0.03]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={2}
          toneMapped={false}
        />
      </mesh>

      {/* Sensor Mast + Stereo Camera + LiDAR */}
      <group position={[0.25, 0.94, 0.38]}>
        <mesh position={[0, 0.3, 0]} castShadow>
          <cylinderGeometry args={[0.04, 0.045, 0.6, 12]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.25} />
        </mesh>
        <group ref={mastRef} position={[0, 0.62, 0]}>
          {/* Stereo Cam Bar */}
          <mesh castShadow>
            <boxGeometry args={[0.36, 0.1, 0.14]} />
            <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} />
          </mesh>
          {/* Twin Lenses */}
          {[-0.1, 0.1].map((lx, i) => (
            <mesh key={i} position={[lx, 0, 0.075]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.03, 0.03, 0.03, 12]} />
              <meshStandardMaterial
                color="#22d3ee"
                emissive="#22d3ee"
                emissiveIntensity={1.6}
              />
            </mesh>
          ))}
          {/* Spinning LiDAR Puck */}
          <mesh ref={lidarRef} position={[0, 0.1, 0]}>
            <cylinderGeometry args={[0.07, 0.07, 0.07, 16]} />
            <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
      </group>

      {/* Articulated Robotic Arm (Front Left) */}
      <group position={[-0.28, 0.85, 0.62]}>
        <mesh position={[0, 0.18, 0.12]} rotation={[0.5, 0, 0]} castShadow>
          <boxGeometry args={[0.08, 0.42, 0.08]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.34, 0.38]} rotation={[1.35, 0, 0]} castShadow>
          <boxGeometry args={[0.065, 0.38, 0.065]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.28, 0.6]}>
          <boxGeometry args={[0.12, 0.06, 0.1]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={1.1}
          />
        </mesh>
      </group>
    </group>
  );
};
