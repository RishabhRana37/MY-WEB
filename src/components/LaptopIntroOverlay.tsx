import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { LaptopModel } from '../scene/LaptopModel';

interface LaptopIntroOverlayProps {
  isMobile: boolean;
  onComplete: () => void;
}

interface IntroSceneProps {
  elapsedRef: React.MutableRefObject<number>;
  pointer: { x: number; y: number };
  isMobile: boolean;
  onFinish: () => void;
}

const IntroScene: React.FC<IntroSceneProps> = ({
  elapsedRef,
  pointer,
  isMobile,
  onFinish,
}) => {
  const { camera } = useThree();
  const spotRef = useRef<THREE.SpotLight>(null);
  const [lidAngle, setLidAngle] = useState(0);
  const [screenOpacity, setScreenOpacity] = useState(0);
  const [baseY, setBaseY] = useState(-2.4);
  const finishedRef = useRef(false);

  useFrame((_, delta) => {
    elapsedRef.current += delta;
    const t = elapsedRef.current;

    // 1. 0.0s: spotlight fades in
    if (spotRef.current) {
      spotRef.current.intensity = THREE.MathUtils.clamp(t / 0.8, 0, 1) * 45;
    }

    // 2. 0.5s: closed laptop floats in from below
    if (t >= 0.5) {
      const floatProgress = THREE.MathUtils.clamp((t - 0.5) / 1.0, 0, 1);
      const eased = 1 - Math.pow(1 - floatProgress, 3);
      setBaseY(THREE.MathUtils.lerp(-2.4, -0.15, eased));
    }

    // 3. 1.5s: camera orbits 90 degrees around the laptop
    if (t < 1.5) {
      camera.position.set(3.8, 1.35, 0.2);
      camera.lookAt(0, 0.25, 0);
    } else if (t < 2.8) {
      const orbitP = THREE.MathUtils.clamp((t - 1.5) / 1.2, 0, 1);
      const eased = 1 - Math.pow(1 - orbitP, 2);
      const angle = THREE.MathUtils.lerp(Math.PI / 2, 0, eased);
      const radius = 3.9;
      camera.position.set(
        Math.sin(angle) * radius,
        THREE.MathUtils.lerp(1.35, 1.15, eased),
        Math.cos(angle) * radius
      );
      camera.lookAt(0, 0.3, 0);
    } else if (t < 5.0) {
      camera.position.lerp(new THREE.Vector3(0, 1.15, 3.85), 1 - Math.exp(-delta * 4));
      camera.lookAt(0, 0.38, 0);
    } else {
      // 6. 5.0s: camera dollies into the screen
      const dollyP = THREE.MathUtils.clamp((t - 5.0) / 0.9, 0, 1);
      camera.position.lerp(new THREE.Vector3(0, 0.65, 1.1), 1 - Math.exp(-delta * 5));
      camera.lookAt(0, 0.55, -0.5);
      if (dollyP >= 0.95 && !finishedRef.current) {
        finishedRef.current = true;
        onFinish();
      }
    }

    // 4. 2.5s: lid opens to ~110 degrees (1.92 rad)
    if (t >= 2.5) {
      const lidP = THREE.MathUtils.clamp((t - 2.5) / 1.2, 0, 1);
      const eased = 1 - Math.pow(1 - lidP, 3);
      setLidAngle(eased * 1.92);
    }

    // 5. 4.0s: screen content fades in
    if (t >= 4.0) {
      setScreenOpacity(THREE.MathUtils.clamp((t - 4.0) / 0.7, 0, 1));
    }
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
      <pointLight position={[0, 1.2, 1.8]} intensity={1.8 * screenOpacity} color="#34d399" />

      <LaptopModel
        lidAngle={lidAngle}
        screenOpacity={screenOpacity}
        pointer={pointer}
        baseY={baseY}
        floatActive={elapsedRef.current > 1.5}
        isMobile={isMobile}
      />
    </>
  );
};

export const LaptopIntroOverlay: React.FC<LaptopIntroOverlayProps> = ({
  isMobile,
  onComplete,
}) => {
  const elapsedRef = useRef(0);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [dissolving, setDissolving] = useState(false);

  const handleFinish = () => {
    setDissolving(true);
    setTimeout(onComplete, 420);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleFinish();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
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
        camera={{ fov: 42, near: 0.1, far: 40, position: [3.8, 1.35, 0.2] }}
      >
        <IntroScene
          elapsedRef={elapsedRef}
          pointer={pointer}
          isMobile={isMobile}
          onFinish={handleFinish}
        />
      </Canvas>

      <div className="pointer-events-none fixed inset-x-0 bottom-6 flex items-center justify-between px-6">
        <span className="font-mono text-xs text-zinc-500">
          RISHABH RANA // INITIALIZING STOREFRONT
        </span>
        <button
          type="button"
          onClick={handleFinish}
          className="pointer-events-auto rounded-full border border-white/20 bg-white/10 px-4 py-1.5 font-mono text-xs font-medium text-white backdrop-blur-md transition hover:border-[#008060] hover:bg-[#008060]"
        >
          Skip Intro (ESC) →
        </button>
      </div>
    </div>
  );
};
