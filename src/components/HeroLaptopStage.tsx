import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Pause, Play, RotateCcw } from 'lucide-react';
import * as THREE from 'three';
import { LaptopModel } from '../scene/LaptopModel';

interface HeroLaptopStageProps {
  webglSupported: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
  activeScreenTitle?: string;
  activeScreenSubtitle?: string;
  onReplayIntro: () => void;
}

const HeroScene: React.FC<{
  pointer: { x: number; y: number };
  scrollY: number;
  paused: boolean;
  isMobile: boolean;
  screenTitle: string;
  screenSubtitle: string;
}> = ({ pointer, scrollY, paused, isMobile, screenTitle, screenSubtitle }) => {
  const { camera } = useThree();

  useFrame((_, delta) => {
    // Scroll-linked subtle camera move on the hero
    const scrollFactor = Math.min(scrollY / 500, 1);
    const targetZ = THREE.MathUtils.lerp(3.75, 4.45, scrollFactor);
    const targetY = THREE.MathUtils.lerp(1.05, 1.45, scrollFactor);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 1 - Math.exp(-delta * 5));
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 1 - Math.exp(-delta * 5));
    camera.lookAt(0, 0.35, 0);
  });

  return (
    <>
      <color attach="background" args={['#090b0f']} />
      <ambientLight intensity={0.35} />
      <spotLight position={[3, 5, 4]} angle={0.45} penumbra={0.8} intensity={40} color="#ffffff" />
      <pointLight position={[-2.5, 2, 2]} intensity={1.4} color="#34d399" />
      <LaptopModel
        lidAngle={1.92}
        screenOpacity={1}
        screenLogo={screenTitle}
        screenHeadline={screenSubtitle}
        pointer={paused ? { x: 0, y: 0 } : pointer}
        baseRotY={-0.18}
        baseY={-0.12}
        floatActive={!paused}
        isMobile={isMobile}
        paused={paused}
      />
    </>
  );
};

export const HeroLaptopStage: React.FC<HeroLaptopStageProps> = ({
  webglSupported,
  isMobile,
  reducedMotion,
  activeScreenTitle = 'RISHABH RANA',
  activeScreenSubtitle = 'ROBOTICS · EDGE-AI · SYSTEMS',
  onReplayIntro,
}) => {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState<{ x: number; y: number } | null>(null);
  const [scrollY, setScrollY] = useState(0);
  const [paused, setPaused] = useState(reducedMotion);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Optional gyroscope tilt on mobile (3D-7)
  useEffect(() => {
    if (!isMobile || paused) return;
    const onOrient = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      const nx = THREE.MathUtils.clamp(e.gamma / 35, -1, 1);
      const ny = THREE.MathUtils.clamp((e.beta - 45) / 35, -1, 1);
      setPointer({ x: nx, y: ny });
    };
    window.addEventListener('deviceorientation', onOrient);
    return () => window.removeEventListener('deviceorientation', onOrient);
  }, [isMobile, paused]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!stageRef.current || paused) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setPointer({ x: nx, y: ny });
    setTrail({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        setPointer({ x: 0, y: 0 });
        setTrail(null);
      }}
      className="relative h-[360px] w-full overflow-hidden rounded-2xl border border-black/10 bg-[#090b0f] shadow-xl sm:h-[440px]"
    >
      {/* Subtle cursor light trail on hero only (3D-6) */}
      {trail && !paused && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-10 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#008060]/25 blur-3xl transition-transform duration-75"
          style={{ left: trail.x, top: trail.y }}
        />
      )}

      {webglSupported && !reducedMotion ? (
        <Canvas
          dpr={isMobile ? [1, 1.5] : [1, 2]}
          camera={{ fov: 42, near: 0.1, far: 40, position: [0, 1.05, 3.75] }}
        >
          <HeroScene
            pointer={pointer}
            scrollY={scrollY}
            paused={paused}
            isMobile={isMobile}
            screenTitle={activeScreenTitle}
            screenSubtitle={activeScreenSubtitle}
          />
        </Canvas>
      ) : (
        /* Static non-WebGL / reduced-motion fallback stage */
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#071318] via-[#0b1922] to-[#111827] p-8 text-center">
          <div className="w-full max-w-md rounded-xl border border-white/15 bg-[#05070a] p-6 shadow-2xl">
            <p className="font-mono text-xs text-emerald-400">PORTFOLIO // STOREFRONT</p>
            <p className="mt-2 font-['Space_Grotesk'] text-2xl font-bold text-white">
              {activeScreenTitle}
            </p>
            <p className="mt-1 text-xs text-zinc-400">{activeScreenSubtitle}</p>
          </div>
          <div className="mt-1 h-3 w-4/5 max-w-lg rounded-b-xl bg-zinc-700" />
        </div>
      )}

      {/* Hero Stage Controls (Accessibility Pause + Replay Intro) */}
      <div className="absolute bottom-3 right-3 z-20 flex items-center gap-2">
        {webglSupported && !reducedMotion && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Play hero animation' : 'Pause hero animation'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/60 px-2.5 py-1.5 font-mono text-[11px] text-white backdrop-blur-md transition hover:border-[#008060] focus:outline-none focus:ring-2 focus:ring-[#008060]"
          >
            {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
            {paused ? 'Play' : 'Pause'}
          </button>
        )}
        {webglSupported && !reducedMotion && (
          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/60 px-2.5 py-1.5 font-mono text-[11px] text-white backdrop-blur-md transition hover:border-[#008060] focus:outline-none focus:ring-2 focus:ring-[#008060]"
          >
            <RotateCcw className="h-3 w-3" />
            Replay Intro
          </button>
        )}
      </div>
    </div>
  );
};
