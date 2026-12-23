import React, { useState } from 'react';
import {
  Download,
  FileText,
  Layers,
  Menu,
  SlidersHorizontal,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { PROFILE, PROJECTS, QualityTier } from '../data/portfolio';
import { trackEvent } from '../utils/analytics';

interface HUDProps {
  selectedProjectId: string | null;
  onSelectProject: (id: string | null) => void;
  onOpenModal: (mode: 'about' | 'contact') => void;
  onSwitchTo2D: () => void;
  muted: boolean;
  onToggleMute: () => void;
  quality: QualityTier;
  onChangeQuality: (q: QualityTier) => void;
  introActive: boolean;
  onSkipIntro: () => void;
  hasInteracted: boolean;
}

export const HUD: React.FC<HUDProps> = ({
  selectedProjectId,
  onSelectProject,
  onOpenModal,
  onSwitchTo2D,
  muted,
  onToggleMute,
  quality,
  onChangeQuality,
  introActive,
  onSkipIntro,
  hasInteracted,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between p-4 sm:p-6">
      {/* Top Persistent HUD Bar */}
      <header className="pointer-events-auto flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0d1117]/80 px-3.5 py-2.5 backdrop-blur-md sm:px-5">
        <button
          type="button"
          onClick={() => onSelectProject(null)}
          className="flex items-center gap-2.5 text-left focus:outline-none focus:ring-2 focus:ring-[#22d3ee]"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#22d3ee] shadow-[0_0_10px_#22d3ee]" />
          <div>
            <div className="font-['Space_Grotesk'] text-sm font-bold leading-none text-[#e6edf3] sm:text-base">
              {PROFILE.name}
            </div>
            <div className="mt-0.5 hidden font-mono text-[10px] text-[#8b949e] sm:block">
              ROBOTICS · UAV · EDGE-AI MISSION BAY
            </div>
          </div>
        </button>

        {/* Desktop Zone Navigation */}
        <nav aria-label="Mission Bay Navigation" className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={() => onSelectProject(null)}
            className={`rounded-lg px-2.5 py-1.5 font-mono text-xs transition ${
              !selectedProjectId
                ? 'bg-[#22d3ee]/15 text-[#22d3ee]'
                : 'text-[#8b949e] hover:text-[#e6edf3]'
            }`}
          >
            BAY OVERVIEW
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('about')}
            className="rounded-lg px-2.5 py-1.5 font-mono text-xs text-[#8b949e] transition hover:text-[#e6edf3]"
          >
            ABOUT
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('contact')}
            className="rounded-lg px-2.5 py-1.5 font-mono text-xs text-[#8b949e] transition hover:text-[#e6edf3]"
          >
            CONTACT
          </button>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute bay audio' : 'Mute bay audio'}
            title={muted ? 'Enable ambient & SFX audio' : 'Mute audio'}
            className="rounded-lg border border-white/15 bg-white/5 p-2 text-[#8b949e] transition hover:border-[#22d3ee]/50 hover:text-[#22d3ee]"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4 text-[#22d3ee]" />}
          </button>

          {/* Quality Selector */}
          <div className="hidden items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2 py-1 lg:flex">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#8b949e]" />
            {(['high', 'balanced', 'low'] as QualityTier[]).map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => onChangeQuality(q)}
                className={`rounded px-1.5 py-0.5 font-mono text-[10px] uppercase transition ${
                  quality === q
                    ? 'bg-[#22d3ee] font-semibold text-[#0a0e14]'
                    : 'text-[#8b949e] hover:text-[#e6edf3]'
                }`}
              >
                {q}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              trackEvent('mode_switch_2d');
              onSwitchTo2D();
            }}
            className="hidden items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 font-mono text-xs text-[#e6edf3] transition hover:border-[#22d3ee]/50 hover:text-[#22d3ee] sm:inline-flex"
          >
            <FileText className="h-3.5 w-3.5" />
            2D View
          </button>

          <a
            href={PROFILE.links.resumeUrl}
            download
            onClick={() => trackEvent('resume_click', { source: '3d_hud' })}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#22d3ee] px-3 py-1.5 font-mono text-xs font-semibold text-[#0a0e14] transition hover:bg-[#67e8f9]"
          >
            <Download className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="rounded-lg border border-white/15 bg-white/5 p-2 text-[#e6edf3] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto mt-2 rounded-xl border border-[#22d3ee]/30 bg-[#0d1117]/95 p-3 backdrop-blur-md md:hidden">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                onSelectProject(null);
                setMobileMenuOpen(false);
              }}
              className="rounded-lg border border-white/10 px-3 py-2 font-mono text-xs text-[#e6edf3]"
            >
              Bay Overview
            </button>
            <button
              type="button"
              onClick={() => {
                onOpenModal('about');
                setMobileMenuOpen(false);
              }}
              className="rounded-lg border border-white/10 px-3 py-2 font-mono text-xs text-[#e6edf3]"
            >
              About &amp; Skills
            </button>
            <button
              type="button"
              onClick={() => {
                onOpenModal('contact');
                setMobileMenuOpen(false);
              }}
              className="rounded-lg border border-white/10 px-3 py-2 font-mono text-xs text-[#e6edf3]"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => {
                onSwitchTo2D();
                setMobileMenuOpen(false);
              }}
              className="rounded-lg border border-white/10 px-3 py-2 font-mono text-xs text-[#22d3ee]"
            >
              Switch to 2D
            </button>
          </div>
        </div>
      )}

      {/* Bottom Station Dock & Controls Cue */}
      {!selectedProjectId && (
        <footer className="flex flex-col items-center gap-2.5">
          {introActive ? (
            <button
              type="button"
              onClick={onSkipIntro}
              className="pointer-events-auto rounded-full border border-[#22d3ee]/40 bg-[#0d1117]/90 px-4 py-1.5 font-mono text-xs text-[#22d3ee] backdrop-blur-md transition hover:bg-[#22d3ee]/20"
            >
              Skip Camera Intro →
            </button>
          ) : (
            !hasInteracted && (
              <div className="rounded-full border border-white/10 bg-[#0d1117]/75 px-3.5 py-1 font-mono text-[11px] text-[#8b949e] backdrop-blur-md">
                Drag to orbit · Scroll to zoom · Click any station to inspect
              </div>
            )
          )}

          {/* Quick-Jump Station Pills */}
          <div className="pointer-events-auto flex max-w-full items-center gap-1.5 overflow-x-auto rounded-xl border border-white/10 bg-[#0d1117]/85 p-1.5 backdrop-blur-md">
            <span className="hidden items-center gap-1 px-2 font-mono text-[10px] text-[#8b949e] sm:inline-flex">
              <Layers className="h-3 w-3 text-[#22d3ee]" />
              STATIONS:
            </span>
            {PROJECTS.map((proj) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => onSelectProject(proj.id)}
                className="whitespace-nowrap rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono text-[11px] text-[#e6edf3] transition hover:border-[#22d3ee]/60 hover:bg-[#22d3ee]/10 hover:text-[#22d3ee]"
              >
                {proj.title.split(' ')[0]}
                {proj.isHero ? ' ★' : ''}
              </button>
            ))}
          </div>
        </footer>
      )}
    </div>
  );
};
