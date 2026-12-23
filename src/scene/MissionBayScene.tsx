import React, { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Bloom, EffectComposer } from '@react-three/postprocessing';
import { PROJECTS, QualityTier } from '../data/portfolio';
import { BayEnvironment } from './BayEnvironment';
import { CameraRig } from './CameraRig';
import { StationBase } from './StationBase';
import { RoverModel } from './models/RoverModel';
import { DroneModel } from './models/DroneModel';
import { LineFollowerModel } from './models/LineFollowerModel';
import { ChakravyuhModel } from './models/ChakravyuhModel';
import { AppliedMLModel } from './models/AppliedMLModel';

interface MissionBaySceneProps {
  selectedProjectId: string | null;
  onSelectProject: (id: string | null) => void;
  introActive: boolean;
  onIntroComplete: () => void;
  quality: QualityTier;
  isMobile: boolean;
  reducedMotion: boolean;
  onSceneReady: () => void;
  onUserInteract: () => void;
}

export const MissionBayScene: React.FC<MissionBaySceneProps> = ({
  selectedProjectId,
  onSelectProject,
  introActive,
  onIntroComplete,
  quality,
  isMobile,
  reducedMotion,
  onSceneReady,
  onUserInteract,
}) => {
  const [tabVisible, setTabVisible] = useState(true);

  // Pause rendering when tab is hidden (Section 10 perf tactic)
  useEffect(() => {
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  const dpr: [number, number] = isMobile
    ? [1, 1.5]
    : quality === 'low'
      ? [1, 1.25]
      : [1, 2];

  return (
    <div className="fixed inset-0 z-0 h-full w-full">
      <Canvas
        shadows={quality !== 'low'}
        dpr={dpr}
        frameloop={tabVisible ? 'always' : 'never'}
        camera={{ fov: 45, near: 0.1, far: 80, position: [0, 5.4, 11.5] }}
        gl={{ antialias: quality !== 'low', powerPreference: 'high-performance' }}
        onCreated={() => onSceneReady()}
        onPointerMissed={() => {
          if (selectedProjectId) {
            onSelectProject(null);
          }
        }}
      >
        <Suspense fallback={null}>
          <BayEnvironment quality={quality} reducedMotion={reducedMotion} />

          <CameraRig
            selectedProjectId={selectedProjectId}
            introActive={introActive}
            onIntroComplete={onIntroComplete}
            reducedMotion={reducedMotion}
            onUserInteract={onUserInteract}
          />

          {/* Station 1: URC 2027 Rover (Hero) */}
          <StationBase
            project={PROJECTS[0]}
            isSelected={selectedProjectId === PROJECTS[0].id}
            anySelected={Boolean(selectedProjectId)}
            onSelect={(id) => onSelectProject(id)}
            labelHeight={2.25}
            padRadius={1.8}
          >
            <RoverModel reducedMotion={reducedMotion} />
          </StationBase>

          {/* Station 2: VimaanX UAV */}
          <StationBase
            project={PROJECTS[1]}
            isSelected={selectedProjectId === PROJECTS[1].id}
            anySelected={Boolean(selectedProjectId)}
            onSelect={(id) => onSelectProject(id)}
            labelHeight={2.35}
          >
            <DroneModel reducedMotion={reducedMotion} />
          </StationBase>

          {/* Station 3: PID Line Follower */}
          <StationBase
            project={PROJECTS[2]}
            isSelected={selectedProjectId === PROJECTS[2].id}
            anySelected={Boolean(selectedProjectId)}
            onSelect={(id) => onSelectProject(id)}
            labelHeight={1.5}
          >
            <LineFollowerModel reducedMotion={reducedMotion} />
          </StationBase>

          {/* Station 4: Chakravyuh SIH */}
          <StationBase
            project={PROJECTS[3]}
            isSelected={selectedProjectId === PROJECTS[3].id}
            anySelected={Boolean(selectedProjectId)}
            onSelect={(id) => onSelectProject(id)}
            labelHeight={2.2}
          >
            <ChakravyuhModel reducedMotion={reducedMotion} />
          </StationBase>

          {/* Station 5: Applied-ML Hackathon Suite */}
          <StationBase
            project={PROJECTS[4]}
            isSelected={selectedProjectId === PROJECTS[4].id}
            anySelected={Boolean(selectedProjectId)}
            onSelect={(id) => onSelectProject(id)}
            labelHeight={2.05}
          >
            <AppliedMLModel reducedMotion={reducedMotion} />
          </StationBase>

          {/* Restrained Bloom on High Quality Desktop */}
          {quality === 'high' && !isMobile && (
            <EffectComposer multisampling={0}>
              <Bloom
                intensity={0.45}
                luminanceThreshold={0.85}
                luminanceSmoothing={0.25}
                mipmapBlur
              />
            </EffectComposer>
          )}
        </Suspense>
      </Canvas>
    </div>
  );
};
