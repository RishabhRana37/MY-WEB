import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ModelProps {
  reducedMotion: boolean;
}

export const LineFollowerModel: React.FC<ModelProps> = ({ reducedMotion }) => {
  const botRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (reducedMotion || !botRef.current) return;
    // Gentle figure-8 / orbital micro-patrol on the test track
    const t = state.clock.elapsedTime * 1.1;
    const radius = 0.72;
    botRef.current.position.x = Math.cos(t) * radius;
    botRef.current.position.z = Math.sin(t) * radius;
    botRef.current.rotation.y = -t;
  });

  return (
    <group position={[0, 0.08, 0]}>
      {/* Circular Glowing Test Track */}
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.68, 0.76, 48]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={1.2}
          toneMapped={false}
        />
      </mesh>

      {/* PID Line-Follower Robot */}
      <group ref={botRef} position={[0.72, 0.08, 0]}>
        {/* Custom PCB Chassis */}
        <mesh castShadow>
          <boxGeometry args={[0.32, 0.05, 0.44]} />
          <meshStandardMaterial color="#0f3d3e" metalness={0.5} roughness={0.4} />
        </mesh>
        {/* ESP32 / Controller Module */}
        <mesh position={[0, 0.05, -0.04]}>
          <boxGeometry args={[0.16, 0.05, 0.2]} />
          <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} />
        </mesh>
        {/* 8-Channel IR Sensor Bar */}
        <mesh position={[0, -0.01, 0.24]}>
          <boxGeometry args={[0.34, 0.025, 0.06]} />
          <meshStandardMaterial color="#111827" />
        </mesh>
        {[-0.12, -0.04, 0.04, 0.12].map((sx, i) => (
          <mesh key={i} position={[sx, -0.02, 0.25]}>
            <sphereGeometry args={[0.014, 8, 8]} />
            <meshStandardMaterial
              color="#22d3ee"
              emissive="#22d3ee"
              emissiveIntensity={2.5}
              toneMapped={false}
            />
          </mesh>
        ))}
        {/* Dual Drive Wheels */}
        {[-0.19, 0.19].map((wx, i) => (
          <mesh key={i} position={[wx, 0, -0.08]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.08, 0.08, 0.045, 16]} />
            <meshStandardMaterial color="#0f172a" roughness={0.85} />
          </mesh>
        ))}
      </group>
    </group>
  );
};
