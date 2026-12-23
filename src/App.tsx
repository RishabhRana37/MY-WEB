import React, { Component, useCallback, useEffect, useState } from 'react';
import { PROJECTS, QualityTier } from './data/portfolio';
import { MissionBayScene } from './scene/MissionBayScene';
import { HUD } from './components/HUD';
import { ProjectDetailPanel } from './components/ProjectDetailPanel';
import { AboutContactModal } from './components/AboutContactModal';
import { BootSequence } from './components/BootSequence';
import { Fallback2D } from './components/Fallback2D';
import { bayAudio } from './utils/audio';
import { trackEvent } from './utils/analytics';
import {
  detectIsMobile,
  detectReducedMotion,
  detectWebGL2Support,
} from './utils/webgl';

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function getInitialProjectId(): string | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const q = params.get('project') || window.location.hash.replace('#', '');
  return PROJECTS.some((p) => p.id === q) ? q : null;
}

export function App() {
  const [webglSupported] = useState(() => detectWebGL2Support());
  const [isMobile] = useState(() => detectIsMobile());
  const [reducedMotion, setReducedMotion] = useState(() => detectReducedMotion());

  const [mode2D, setMode2D] = useState(() => !detectWebGL2Support());
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(() =>
    getInitialProjectId()
  );
  const [modalMode, setModalMode] = useState<'about' | 'contact' | null>(null);
  const [bootDone, setBootDone] = useState(() => reducedMotion || Boolean(getInitialProjectId()));
  const [introActive, setIntroActive] = useState(
    () => !reducedMotion && !getInitialProjectId()
  );
  const [sceneReady, setSceneReady] = useState(false);
  const [muted, setMuted] = useState(true);
  const [quality, setQuality] = useState<QualityTier>(() =>
    detectIsMobile() ? 'balanced' : 'high'
  );
  const [hasInteracted, setHasInteracted] = useState(false);

  // Listen to prefers-reduced-motion changes
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Sync deep-link URL parameter (F14)
  const handleSelectProject = useCallback((id: string | null) => {
    setSelectedProjectId(id);
    setHasInteracted(true);
    if (id) {
      setIntroActive(false);
      trackEvent('project_open', { id, mode: '3d' });
      const url = new URL(window.location.href);
      url.searchParams.set('project', id);
      window.history.replaceState({}, '', url.toString());
    } else {
      bayAudio.playBack();
      const url = new URL(window.location.href);
      url.searchParams.delete('project');
      window.history.replaceState({}, '', url.toString());
    }
  }, []);

  // Escape key closes modal or exits project focus
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (modalMode) {
          setModalMode(null);
        } else if (selectedProjectId) {
          handleSelectProject(null);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalMode, selectedProjectId, handleSelectProject]);

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    bayAudio.setMuted(next);
  };

  const handleSkipIntro = () => {
    trackEvent('intro_skip');
    setIntroActive(false);
  };

  if (mode2D || !webglSupported) {
    return (
      <Fallback2D
        webglSupported={webglSupported}
        initialProjectId={selectedProjectId}
        onEnter3D={() => setMode2D(false)}
      />
    );
  }

  const activeProject = selectedProjectId
    ? PROJECTS.find((p) => p.id === selectedProjectId) ?? null
    : null;

  return (
    <WebGLErrorBoundary
      fallback={
        <Fallback2D
          webglSupported={false}
          initialProjectId={selectedProjectId}
        />
      }
    >
      <div className="relative h-screen w-screen overflow-hidden bg-[#0a0e14]">
        <MissionBayScene
          selectedProjectId={selectedProjectId}
          onSelectProject={handleSelectProject}
          introActive={introActive}
          onIntroComplete={() => setIntroActive(false)}
          quality={quality}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
          onSceneReady={() => setSceneReady(true)}
          onUserInteract={() => {
            if (!hasInteracted) {
              setHasInteracted(true);
              trackEvent('scene_interact');
            }
          }}
        />

        {!bootDone && (
          <BootSequence
            sceneReady={sceneReady}
            onComplete={() => setBootDone(true)}
          />
        )}

        <HUD
          selectedProjectId={selectedProjectId}
          onSelectProject={handleSelectProject}
          onOpenModal={(m) => setModalMode(m)}
          onSwitchTo2D={() => setMode2D(true)}
          muted={muted}
          onToggleMute={handleToggleMute}
          quality={quality}
          onChangeQuality={setQuality}
          introActive={introActive && bootDone}
          onSkipIntro={handleSkipIntro}
          hasInteracted={hasInteracted}
        />

        {activeProject && (
          <ProjectDetailPanel
            project={activeProject}
            onClose={() => handleSelectProject(null)}
            onSelectProject={(id) => handleSelectProject(id)}
          />
        )}

        {modalMode && (
          <AboutContactModal
            mode={modalMode}
            onClose={() => setModalMode(null)}
            onSwitchMode={(m) => setModalMode(m)}
          />
        )}
      </div>
    </WebGLErrorBoundary>
  );
}

export default App;
