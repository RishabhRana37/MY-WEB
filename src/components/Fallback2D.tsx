import React, { useState } from 'react';
import {
  ArrowUpRight,
  Box,
  Cpu,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Send,
  Terminal,
} from 'lucide-react';
import { PROFILE, PROJECTS, ProjectItem } from '../data/portfolio';
import { trackEvent } from '../utils/analytics';

interface Fallback2DProps {
  webglSupported: boolean;
  onEnter3D?: () => void;
  initialProjectId?: string | null;
}

export const Fallback2D: React.FC<Fallback2DProps> = ({
  webglSupported,
  onEnter3D,
  initialProjectId,
}) => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(() =>
    initialProjectId ? PROJECTS.find((p) => p.id === initialProjectId) ?? null : null
  );
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formSent, setFormSent] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    trackEvent('contact_click', { source: '2d_form' });
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name || 'Visitor'}`);
    const body = encodeURIComponent(
      `${formState.message}\n\nReply to: ${formState.email}`
    );
    window.location.href = `mailto:${PROFILE.links.emailDisplay}?subject=${subject}&body=${body}`;
    setFormSent(true);
  };

  return (
    <div className="min-h-screen bg-[#0a0e14] text-[#e6edf3]">
      {/* Sticky Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0a0e14]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a
            href="#hub"
            className="flex items-center gap-2.5 font-['Space_Grotesk'] text-base font-bold tracking-tight text-[#e6edf3] focus:outline-none focus:ring-2 focus:ring-[#22d3ee]"
          >
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#22d3ee] shadow-[0_0_10px_#22d3ee]" />
            <span>RISHABH RANA</span>
            <span className="hidden font-mono text-xs font-normal text-[#8b949e] sm:inline">
              // FIELD_LAB_2D
            </span>
          </a>

          <nav aria-label="Primary navigation" className="flex items-center gap-2 sm:gap-5">
            <a
              href="#projects"
              className="rounded px-2 py-1 text-sm text-[#8b949e] transition hover:text-[#22d3ee] focus:outline-none focus:ring-2 focus:ring-[#22d3ee]"
            >
              Projects
            </a>
            <a
              href="#about"
              className="rounded px-2 py-1 text-sm text-[#8b949e] transition hover:text-[#22d3ee] focus:outline-none focus:ring-2 focus:ring-[#22d3ee]"
            >
              About
            </a>
            <a
              href="#contact"
              className="rounded px-2 py-1 text-sm text-[#8b949e] transition hover:text-[#22d3ee] focus:outline-none focus:ring-2 focus:ring-[#22d3ee]"
            >
              Contact
            </a>
            <a
              href={PROFILE.links.resumeUrl}
              download
              onClick={() => trackEvent('resume_click', { source: '2d_nav' })}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#22d3ee]/40 bg-[#22d3ee]/10 px-3 py-1.5 font-mono text-xs font-medium text-[#22d3ee] transition hover:bg-[#22d3ee]/20 focus:outline-none focus:ring-2 focus:ring-[#22d3ee]"
            >
              <Download className="h-3.5 w-3.5" />
              Resume
            </a>
            {webglSupported && onEnter3D && (
              <button
                type="button"
                onClick={onEnter3D}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#22d3ee] px-3 py-1.5 font-mono text-xs font-semibold text-[#0a0e14] transition hover:bg-[#67e8f9] focus:outline-none focus:ring-2 focus:ring-white"
              >
                <Box className="h-3.5 w-3.5" />
                3D Bay
              </button>
            )}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        {/* Hub / Hero */}
        <section id="hub" className="pb-16 pt-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#22d3ee]/30 bg-[#22d3ee]/10 px-3 py-1 font-mono text-xs text-[#22d3ee]">
            <Terminal className="h-3.5 w-3.5" />
            <span>MISSION BAY // SYSTEMS READY</span>
          </div>
          <h1 className="mt-5 font-['Space_Grotesk'] text-4xl font-bold tracking-tight text-[#e6edf3] sm:text-6xl">
            {PROFILE.name}
          </h1>
          <p className="mt-3 font-['Space_Grotesk'] text-xl font-medium text-[#22d3ee] sm:text-2xl">
            {PROFILE.tagline}
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#8b949e] sm:text-lg">
            {PROFILE.bio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.links.resumeUrl}
              download
              onClick={() => trackEvent('resume_click', { source: '2d_hero' })}
              className="inline-flex items-center gap-2 rounded-lg bg-[#22d3ee] px-5 py-2.5 text-sm font-semibold text-[#0a0e14] transition hover:bg-[#67e8f9] focus:outline-none focus:ring-2 focus:ring-white"
            >
              <Download className="h-4 w-4" />
              Download Resume (PDF)
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0d1117] px-5 py-2.5 text-sm font-medium text-[#e6edf3] transition hover:border-[#22d3ee]/50 hover:text-[#22d3ee] focus:outline-none focus:ring-2 focus:ring-[#22d3ee]"
            >
              Explore Builds
              <ArrowUpRight className="h-4 w-4" />
            </a>
            {webglSupported && onEnter3D && (
              <button
                type="button"
                onClick={onEnter3D}
                className="inline-flex items-center gap-2 rounded-lg border border-[#22d3ee]/40 bg-[#22d3ee]/10 px-5 py-2.5 font-mono text-sm font-medium text-[#22d3ee] transition hover:bg-[#22d3ee]/20 focus:outline-none focus:ring-2 focus:ring-[#22d3ee]"
              >
                <Box className="h-4 w-4" />
                Launch 3D Mission Bay
              </button>
            )}
          </div>
        </section>

        {/* Projects Grid */}
        <section id="projects" className="border-t border-white/10 py-14">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#22d3ee]">
                01 // FEATURED BUILDS
              </p>
              <h2 className="mt-1 font-['Space_Grotesk'] text-2xl font-bold text-[#e6edf3] sm:text-3xl">
                Hardware, Autonomy &amp; Applied-ML Systems
              </h2>
            </div>
            <p className="text-sm text-[#8b949e]">
              Select any station to inspect architecture, role, and outcomes.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className={`group flex flex-col justify-between rounded-xl border bg-[#0d1117] p-6 transition ${
                  project.isHero
                    ? 'border-[#22d3ee]/40 shadow-[0_0_30px_rgba(34,211,238,0.08)] md:col-span-2'
                    : 'border-white/10 hover:border-[#22d3ee]/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-[#22d3ee]">{project.code}</span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-[#8b949e]">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="mt-2 font-['Space_Grotesk'] text-xl font-bold text-[#e6edf3]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#8b949e]">
                    {project.tagline}
                  </p>

                  <div className="mt-4 space-y-2 text-sm">
                    <p className="text-[#e6edf3]">
                      <span className="font-mono text-xs text-[#22d3ee]">ROLE: </span>
                      {project.role}
                    </p>
                    <ul className="space-y-1 text-[#8b949e]">
                      {project.results.map((r) => (
                        <li key={r} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22d3ee]" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#22d3ee]/20 bg-[#22d3ee]/5 px-2 py-0.5 font-mono text-xs text-[#22d3ee]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#e6edf3] transition hover:border-[#22d3ee]/50 hover:text-[#22d3ee]"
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

                  <button
                    type="button"
                    onClick={() => {
                      trackEvent('project_open', { id: project.id, mode: '2d' });
                      setSelectedProject(project);
                    }}
                    className="font-mono text-xs font-medium text-[#22d3ee] hover:underline focus:outline-none focus:ring-2 focus:ring-[#22d3ee]"
                  >
                    Inspect Problem &amp; Specs →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* About & Skills */}
        <section id="about" className="border-t border-white/10 py-14">
          <p className="font-mono text-xs uppercase tracking-widest text-[#22d3ee]">
            02 // OPERATOR PROFILE
          </p>
          <h2 className="mt-1 font-['Space_Grotesk'] text-2xl font-bold text-[#e6edf3] sm:text-3xl">
            About &amp; Technical Stack
          </h2>

          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-[#0d1117] p-6">
              <div className="flex items-center gap-2 font-mono text-xs text-[#22d3ee]">
                <Cpu className="h-4 w-4" />
                <span>FOCUS &amp; TARGET ROLES</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#8b949e]">{PROFILE.bio}</p>
              <h3 className="mt-5 font-mono text-xs uppercase tracking-wider text-[#e6edf3]">
                Currently Seeking
              </h3>
              <ul className="mt-2 space-y-2 text-sm text-[#8b949e]">
                {PROFILE.lookingFor.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22d3ee]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
              {PROFILE.skills.map((group) => (
                <div
                  key={group.group}
                  className="rounded-xl border border-white/10 bg-[#0d1117] p-5"
                >
                  <h3 className="font-['Space_Grotesk'] text-base font-semibold text-[#e6edf3]">
                    {group.group}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-[#e6edf3]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact & Resume */}
        <section id="contact" className="border-t border-white/10 py-14">
          <p className="font-mono text-xs uppercase tracking-widest text-[#22d3ee]">
            03 // COMMS &amp; RESUME
          </p>
          <h2 className="mt-1 font-['Space_Grotesk'] text-2xl font-bold text-[#e6edf3] sm:text-3xl">
            Get in Touch
          </h2>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0d1117] p-6">
              <div>
                <p className="text-sm leading-relaxed text-[#8b949e]">
                  Open to robotics/autonomy internships, research collaborations (IIT &amp; labs),
                  and challenging systems engineering builds.
                </p>
                <div className="mt-6 space-y-3">
                  <a
                    href={PROFILE.links.email}
                    onClick={() => trackEvent('contact_click', { channel: 'email' })}
                    className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-[#e6edf3] transition hover:border-[#22d3ee]/50 hover:text-[#22d3ee]"
                  >
                    <Mail className="h-4 w-4 text-[#22d3ee]" />
                    <span>{PROFILE.links.emailDisplay}</span>
                  </a>
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => trackEvent('contact_click', { channel: 'github' })}
                    className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-[#e6edf3] transition hover:border-[#22d3ee]/50 hover:text-[#22d3ee]"
                  >
                    <Github className="h-4 w-4 text-[#22d3ee]" />
                    <span>github.com/RishabhRana37</span>
                  </a>
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => trackEvent('contact_click', { channel: 'linkedin' })}
                    className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-[#e6edf3] transition hover:border-[#22d3ee]/50 hover:text-[#22d3ee]"
                  >
                    <Linkedin className="h-4 w-4 text-[#22d3ee]" />
                    <span>LinkedIn Profile</span>
                  </a>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10">
                <a
                  href={PROFILE.links.resumeUrl}
                  download
                  onClick={() => trackEvent('resume_click', { source: '2d_contact' })}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#22d3ee] px-4 py-2.5 text-sm font-semibold text-[#0a0e14] transition hover:bg-[#67e8f9]"
                >
                  <Download className="h-4 w-4" />
                  Download Resume (PDF)
                </a>
              </div>
            </div>

            <form
              onSubmit={handleContactSubmit}
              className="rounded-xl border border-white/10 bg-[#0d1117] p-6"
            >
              <h3 className="font-['Space_Grotesk'] text-lg font-semibold text-[#e6edf3]">
                Send a Direct Message
              </h3>
              <div className="mt-4 space-y-4">
                <div>
                  <label htmlFor="c-name" className="block font-mono text-xs text-[#8b949e]">
                    NAME
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Recruiter / Professor / Collaborator"
                    className="mt-1 w-full rounded-lg border border-white/15 bg-[#0a0e14] px-3 py-2 text-sm text-[#e6edf3] placeholder-[#8b949e]/60 focus:border-[#22d3ee] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="block font-mono text-xs text-[#8b949e]">
                    EMAIL
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="you@organization.com"
                    className="mt-1 w-full rounded-lg border border-white/15 bg-[#0a0e14] px-3 py-2 text-sm text-[#e6edf3] placeholder-[#8b949e]/60 focus:border-[#22d3ee] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="c-msg" className="block font-mono text-xs text-[#8b949e]">
                    MESSAGE
                  </label>
                  <textarea
                    id="c-msg"
                    rows={3}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Let's talk about robotics, research, or engineering..."
                    className="mt-1 w-full rounded-lg border border-white/15 bg-[#0a0e14] px-3 py-2 text-sm text-[#e6edf3] placeholder-[#8b949e]/60 focus:border-[#22d3ee] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#22d3ee]/40 bg-[#22d3ee]/10 px-4 py-2.5 text-sm font-medium text-[#22d3ee] transition hover:bg-[#22d3ee]/20"
                >
                  <Send className="h-4 w-4" />
                  {formSent ? 'Mail Client Opened' : 'Transmit Message'}
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      {/* Project Detail Modal in 2D */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#22d3ee]/40 bg-[#0d1117] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs text-[#22d3ee]">{selectedProject.code}</span>
                <h3 className="mt-1 font-['Space_Grotesk'] text-2xl font-bold text-[#e6edf3]">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-lg border border-white/15 px-3 py-1 font-mono text-xs text-[#8b949e] hover:border-[#22d3ee] hover:text-[#22d3ee]"
              >
                ESC / CLOSE
              </button>
            </div>
            <p className="mt-3 text-sm text-[#8b949e]">{selectedProject.tagline}</p>
            <div className="mt-5 space-y-4 text-sm">
              <div>
                <h4 className="font-mono text-xs uppercase text-[#22d3ee]">Problem Solved</h4>
                <p className="mt-1 leading-relaxed text-[#e6edf3]">{selectedProject.problem}</p>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase text-[#22d3ee]">My Role</h4>
                <p className="mt-1 leading-relaxed text-[#e6edf3]">{selectedProject.role}</p>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase text-[#22d3ee]">Key Results</h4>
                <ul className="mt-1 space-y-1.5 text-[#e6edf3]">
                  {selectedProject.results.map((r) => (
                    <li key={r} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22d3ee]" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
