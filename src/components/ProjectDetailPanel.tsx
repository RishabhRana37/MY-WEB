import React from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, ExternalLink, Github } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolio';

interface ProjectDetailPanelProps {
  project: ProjectItem;
  onClose: () => void;
  onSelectProject: (id: string) => void;
}

export const ProjectDetailPanel: React.FC<ProjectDetailPanelProps> = ({
  project,
  onClose,
  onSelectProject,
}) => {
  const idx = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <aside
      aria-label={`Project details: ${project.title}`}
      className="pointer-events-auto fixed bottom-4 left-4 right-4 z-30 max-h-[68vh] overflow-y-auto rounded-2xl border border-[#22d3ee]/40 bg-[#0d1117]/90 p-5 shadow-[0_0_40px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:bottom-6 sm:left-auto sm:right-6 sm:top-20 sm:max-h-[calc(100vh-7rem)] sm:w-[420px] sm:p-6"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#22d3ee]/40 bg-[#22d3ee]/10 px-3 py-1.5 font-mono text-xs font-medium text-[#22d3ee] transition hover:bg-[#22d3ee]/20 focus:outline-none focus:ring-2 focus:ring-[#22d3ee]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Bay
        </button>
        <span className="font-mono text-[11px] text-[#8b949e]">{project.code}</span>
      </div>

      {/* Title & Tagline */}
      <div className="mt-4">
        <span className="inline-block rounded-full border border-[#22d3ee]/30 bg-[#22d3ee]/10 px-2.5 py-0.5 font-mono text-[11px] text-[#22d3ee]">
          {project.category}
        </span>
        <h2 className="mt-2 font-['Space_Grotesk'] text-xl font-bold text-[#e6edf3] sm:text-2xl">
          {project.title}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-[#8b949e]">{project.tagline}</p>
      </div>

      {/* Problem & Role */}
      <div className="mt-5 space-y-4 text-sm">
        <div>
          <h3 className="font-mono text-[11px] uppercase tracking-wider text-[#22d3ee]">
            Problem Solved
          </h3>
          <p className="mt-1 leading-relaxed text-[#e6edf3]/90">{project.problem}</p>
        </div>

        <div>
          <h3 className="font-mono text-[11px] uppercase tracking-wider text-[#22d3ee]">
            My Role
          </h3>
          <p className="mt-1 leading-relaxed text-[#e6edf3]/90">{project.role}</p>
        </div>

        <div>
          <h3 className="font-mono text-[11px] uppercase tracking-wider text-[#22d3ee]">
            Key Outcomes
          </h3>
          <ul className="mt-1.5 space-y-1.5 text-[#e6edf3]/90">
            {project.results.map((res) => (
              <li key={res} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22d3ee]" />
                <span>{res}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-[11px] uppercase tracking-wider text-[#22d3ee]">
            Tech Stack
          </h3>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-[#22d3ee]/25 bg-[#22d3ee]/10 px-2 py-0.5 font-mono text-xs text-[#22d3ee]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
        {project.links.map((link) => (
          <a
            key={link.label}
            href={link.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#22d3ee] px-3.5 py-2 text-xs font-semibold text-[#0a0e14] transition hover:bg-[#67e8f9]"
          >
            {link.kind === 'github' ? (
              <Github className="h-3.5 w-3.5" />
            ) : (
              <ExternalLink className="h-3.5 w-3.5" />
            )}
            {link.label}
          </a>
        ))}
      </div>

      {/* Station Switcher */}
      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
        <button
          type="button"
          onClick={() => onSelectProject(prevProject.id)}
          className="inline-flex items-center gap-1 font-mono text-xs text-[#8b949e] transition hover:text-[#22d3ee]"
        >
          <ChevronLeft className="h-4 w-4" />
          Prev Station
        </button>
        <button
          type="button"
          onClick={() => onSelectProject(nextProject.id)}
          className="inline-flex items-center gap-1 font-mono text-xs text-[#8b949e] transition hover:text-[#22d3ee]"
        >
          Next Station
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </aside>
  );
};
