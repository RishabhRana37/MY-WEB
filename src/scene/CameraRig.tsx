import React, { useEffect, useRef } from 'react';
import { OrbitControls } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import {
  BAY_OVERVIEW_CAMERA,
  INTRO_START_CAMERA,
  PROJECTS,
} from '../data/portfolio';

interface CameraRigProps {
  selectedProjectId: string | null;
  introActive: boolean;
  onIntroComplete: () => void;
  reducedMotion: boolean;
  onUserInteract: () => void;
}

export const CameraRig: React.FC<CameraRigProps> = ({
  selectedProjectId,
  introActive,
  onIntroComplete,
  reducedMotion,
  onUserInteract,
}) => {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera } = useThree();
  const desiredPos = useRef(new THREE.Vector3(...BAY_OVERVIEW_CAMERA.position));
  const desiredTarget = useRef(new THREE.Vector3(...BAY_OVERVIEW_CAMERA.target));
  const introTimer = useRef(0);
  const isTransitioning = useRef(false);

  // Set initial camera position on mount
  useEffect(() => {
    if (introActive && !reducedMotion && !selectedProjectId) {
      camera.position.set(...INTRO_START_CAMERA.position);
      if (controlsRef.current) {
        controlsRef.current.target.set(...INTRO_START_CAMERA.target);
        controlsRef.current.update();
      }
      introTimer.current = 0;
    } else {
      camera.position.set(...BAY_OVERVIEW_CAMERA.position);
      if (controlsRef.current) {
        controlsRef.current.target.set(...BAY_OVERVIEW_CAMERA.target);
        controlsRef.current.update();
      }
      if (introActive) onIntroComplete();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update target when selectedProjectId changes
  useEffect(() => {
    if (selectedProjectId) {
      const proj = PROJECTS.find((p) => p.id === selectedProjectId);
      if (proj) {
        desiredPos.current.set(...proj.cameraPos);
        desiredTarget.current.set(...proj.targetPos);
        isTransitioning.current = true;
      }
    } else if (!introActive) {
      desiredPos.current.set(...BAY_OVERVIEW_CAMERA.position);
      desiredTarget.current.set(...BAY_OVERVIEW_CAMERA.target);
      isTransitioning.current = true;
    }
  }, [selectedProjectId, introActive]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;

    // 1. Intro pull-back sequence
    if (introActive && !selectedProjectId) {
      if (reducedMotion) {
        camera.position.set(...BAY_OVERVIEW_CAMERA.position);
        controls.target.set(...BAY_OVERVIEW_CAMERA.target);
        controls.update();
        onIntroComplete();
        return;
      }
      introTimer.current += delta;
      // Hold tight shot briefly, then pull back smoothly
      if (introTimer.current > 0.35) {
        const lerpAlpha = 1 - Math.exp(-delta * 2.4);
        desiredPos.current.set(...BAY_OVERVIEW_CAMERA.position);
        desiredTarget.current.set(...BAY_OVERVIEW_CAMERA.target);
        camera.position.lerp(desiredPos.current, lerpAlpha);
        controls.target.lerp(desiredTarget.current, lerpAlpha);
        controls.update();
        if (camera.position.distanceTo(desiredPos.current) < 0.12) {
          onIntroComplete();
        }
      }
      return;
    }

    // 2. Focus dolly or return-to-bay transition
    if (selectedProjectId || isTransitioning.current) {
      if (reducedMotion) {
        camera.position.copy(desiredPos.current);
        controls.target.copy(desiredTarget.current);
        controls.update();
        isTransitioning.current = false;
        return;
      }
      const speed = selectedProjectId ? 4.5 : 3.8;
      const alpha = 1 - Math.exp(-delta * speed);
      camera.position.lerp(desiredPos.current, alpha);
      controls.target.lerp(desiredTarget.current, alpha);
      controls.update();

      if (
        !selectedProjectId &&
        camera.position.distanceTo(desiredPos.current) < 0.08
      ) {
        isTransitioning.current = false;
      }
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enabled={!selectedProjectId && !introActive}
      enableDamping
      dampingFactor={0.07}
      enablePan={false}
      minDistance={3.2}
      maxDistance={18.5}
      minPolarAngle={0.25}
      maxPolarAngle={Math.PI / 2.15}
      onStart={() => {
        isTransitioning.current = false;
        onUserInteract();
      }}
    />
  );
};
