import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import * as THREE from 'three';
import { LaptopModel } from '../scene/LaptopModel';

interface LaptopIntroOverlayProps {
  isMobile: boolean;
  onComplete: () => void;
}

interface TimelineState {
  spotIntensity: number;
  baseY: number;
  orbitAngle: number;
  camY: number;
  camZ: number;
  lookY: number;
  lookZ: number;
  lidAngle: number;
  screenOpacity: number;
}

const IntroScene: React.FC<{
  stateRef: React.MutableRefObject<TimelineState>;
  pointer: { x: number; y: number };
  isMobile: boolean;
}> = ({ stateRef, pointer, isMobile }) => {
  const { camera } = useThree();
  const spotRef = useRef<THREE.SpotLight>(null);
  const [renderVals, setRenderVals] = useState({
    lidAngle: 0,
    screenOpacity: 0,
    baseY: -2.5,
  });

  useFrame(() => {
    const s = stateRef.current;
    if (spotRef.current) {
      spotRef.current.intensity = s.spotIntensity;
    }

    // Orbit camera from 90 deg around laptop -> front -> dolly in
    const radius = s.camZ;
    camera.position.set(
      Math.sin(s.orbitAngle) * radius,
      s.camY,
      Math.cos(s.orbitAngle) * radius
    );
    camera.lookAt(0, s.lookY, s.lookZ);

    setRenderVals((prev) => {
      if (
        Math.abs(prev.lidAngle - s.lidAngle) < 0.005 &&
        Math.abs(prev.screenOpacity - s.screenOpacity) < 0.005 &&
        Math.abs(prev.baseY - s.baseY) < 0.005
      ) {
        return prev;
      }
      return {
        lidAngle: s.lidAngle,
        screenOpacity: s.screenOpacity,
        baseY: s.baseY,
      };
    });
  });

  return (
    <>
      <color attach="background" args={['#050608']} />
      <ambientLight intensity={0.22} />
      <spotLight
        ref={spotRef}
        position={[2.5, 5.5, 4]}
        angle={0.45}
        penumbra={0.8}
        intensity={0}
        color="#f8fafc"
      />
      <pointLight
        position={[0, 1.2, 1.8]}
        intensity={1.8 * renderVals.screenOpacity}
        color="#34d399"
      />

      <LaptopModel
        lidAngle={renderVals.lidAngle}
        screenOpacity={renderVals.screenOpacity}
        pointer={pointer}
        baseY={renderVals.baseY}
        floatActive={renderVals.lidAngle > 0.1}
        isMobile={isMobile}
      />
    </>
  );
};

export const LaptopIntroOverlay: React.FC<LaptopIntroOverlayProps> = ({
  isMobile,
  onComplete,
}) => {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [dissolving, setDissolving] = useState(false);

  const stateRef = useRef<TimelineState>({
    spotIntensity: 0,
    baseY: -2.5,
    orbitAngle: Math.PI / 2,
    camY: 1.35,
    camZ: 3.9,
    lookY: 0.25,
    lookZ: 0,
    lidAngle: 0,
    screenOpacity: 0,
  });

  const handleFinish = () => {
    setDissolving(true);
    setTimeout(onComplete, 420);
  };

  useEffect(() => {
    const s = stateRef.current;
    const tl = gsap.timeline({
      onComplete: () => handleFinish(),
    });

    // 0.0s: soft spotlight fades in
    tl.to(s, { spotIntensity: 48, duration: 0.8, ease: 'power2.out' }, 0);
    // 0.5s: closed glossy laptop floats up from below
    tl.to(s, { baseY: -0.15, duration: 1.1, ease: 'power3.out' }, 0.5);
    // 1.5s: camera orbits 90 degrees around the laptop
    tl.to(
      s,
      { orbitAngle: 0, camY: 1.15, lookY: 0.35, duration: 1.3, ease: 'power2.inOut' },
      1.5
    );
    // 2.5s: lid opens to ~110 degrees (1.92 rad)
    tl.to(s, { lidAngle: 1.92, duration: 1.3, ease: 'power3.out' }, 2.5);
    // 4.0s: screen logo and hero line fade in
    tl.to(s, { screenOpacity: 1, duration: 0.8, ease: 'power2.out' }, 4.0);
    // 5.0s: camera dollies into the screen
    tl.to(
      s,
      { camZ: 1.05, camY: 0.65, lookY: 0.55, lookZ: -0.5, duration: 1.0, ease: 'power2.in' },
      5.0
    );

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        tl.kill();
        handleFinish();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      tl.kill();
      window.removeEventListener('keydown', onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    setPointer({ x: nx, y: ny });
  };

  return (
    <div
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      className={`fixed inset-0 z-50 bg-[#050608] transition-opacity duration-500 ${
        dissolving ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <Canvas
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        camera={{ fov: 42, near: 0.1, far: 40, position: [3.9, 1.35, 0] }}
      >
        <IntroScene stateRef={stateRef} pointer={pointer} isMobile={isMobile} />
      </Canvas>

      <div className="pointer-events-none fixed inset-x-0 bottom-6 flex items-center justify-between px-6">
        <span className="font-mono text-xs text-zinc-400">
          RISHABH RANA // LOADING STOREFRONT
        </span>
        <button
          type="button"
          onClick={handleFinish}
          className="pointer-events-auto rounded-full border border-white/25 bg-white/10 px-4 py-1.5 font-mono text-xs font-medium text-white backdrop-blur-md transition hover:border-[#008060] hover:bg-[#008060] focus:outline-none focus:ring-2 focus:ring-white"
        >
          Skip Intro (ESC) →
        </button>
      </div>
    </div>
  );
};
