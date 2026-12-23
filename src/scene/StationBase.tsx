import React, { useState } from 'react';
import { Html } from '@react-three/drei';
import { ProjectItem } from '../data/portfolio';
import { bayAudio } from '../utils/audio';

interface StationBaseProps {
  project: ProjectItem;
  isSelected: boolean;
  anySelected: boolean;
  onSelect: (id: string) => void;
  labelHeight?: number;
  padRadius?: number;
  children: React.ReactNode;
}

export const StationBase: React.FC<StationBaseProps> = ({
  project,
  isSelected,
  anySelected,
  onSelect,
  labelHeight = 2.1,
  padRadius = 1.65,
  children,
}) => {
  const [hovered, setHovered] = useState(false);

  const handlePointerOver = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    if (!hovered) {
      setHovered(true);
      bayAudio.playHover();
    }
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = () => {
    setHovered(false);
    document.body.style.cursor = 'auto';
  };

  const handleClick = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    bayAudio.playSelect();
    onSelect(project.id);
  };

  const active = hovered || isSelected;

  return (
    <group
      position={project.position}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      {/* Platform Pedestal */}
      <mesh position={[0, 0.04, 0]} receiveShadow>
        <cylinderGeometry args={[padRadius, padRadius + 0.14, 0.08, 36]} />
        <meshStandardMaterial
          color="#111822"
          metalness={0.75}
          roughness={0.35}
        />
      </mesh>

      {/* Glowing Accent Ring */}
      <mesh position={[0, 0.085, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[padRadius - 0.07, padRadius, 48]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={active ? 2.4 : 0.7}
          toneMapped={false}
        />
      </mesh>

      {/* Station Hardware / Hologram */}
      {children}

      {/* Diegetic Floating HUD Label */}
      {(!anySelected || isSelected) && (
        <Html
          position={[0, labelHeight, 0]}
          center
          distanceFactor={10}
          zIndexRange={[10, 0]}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              bayAudio.playSelect();
              onSelect(project.id);
            }}
            className={`group flex flex-col items-start rounded-lg border px-3 py-1.5 text-left backdrop-blur-md transition-all duration-200 ${
              active
                ? 'scale-105 border-[#22d3ee] bg-[#0d1117]/95 shadow-[0_0_20px_rgba(34,211,238,0.35)]'
                : 'border-white/15 bg-[#0d1117]/80 hover:border-[#22d3ee]/60'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#22d3ee]" />
              <span className="font-mono text-[10px] tracking-wider text-[#22d3ee]">
                {project.code}
              </span>
            </div>
            <span className="mt-0.5 whitespace-nowrap font-['Space_Grotesk'] text-xs font-semibold text-[#e6edf3]">
              {project.title}
            </span>
          </button>
        </Html>
      )}
    </group>
  );
};
