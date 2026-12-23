import React, { useState } from 'react';
import { Check, Copy, Download, Github, Linkedin, Mail, Send, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { trackEvent } from '../utils/analytics';

interface AboutContactModalProps {
  mode: 'about' | 'contact';
  onClose: () => void;
  onSwitchMode: (mode: 'about' | 'contact') => void;
}

export const AboutContactModal: React.FC<AboutContactModalProps> = ({
  mode,
  onClose,
  onSwitchMode,
}) => {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.emailDisplay);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = PROFILE.links.email;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    trackEvent('contact_click', { source: '3d_hud_form' });
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name || 'Visitor'}`);
    const body = encodeURIComponent(
      `${formState.message}\n\nReply to: ${formState.email}`
    );
    window.location.href = `mailto:${PROFILE.links.emailDisplay}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={mode === 'about' ? 'About Rishabh Rana' : 'Contact and Resume'}
      className="pointer-events-auto fixed inset-0 z-40 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#22d3ee]/40 bg-[#0d1117]/95 p-6 shadow-[0_0_50px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSwitchMode('about')}
              className={`rounded-lg px-3 py-1.5 font-mono text-xs transition ${
                mode === 'about'
                  ? 'bg-[#22d3ee] font-semibold text-[#0a0e14]'
                  : 'border border-white/10 text-[#8b949e] hover:text-[#e6edf3]'
              }`}
            >
              01 // ABOUT &amp; SKILLS
            </button>
            <button
              type="button"
              onClick={() => onSwitchMode('contact')}
              className={`rounded-lg px-3 py-1.5 font-mono text-xs transition ${
                mode === 'contact'
                  ? 'bg-[#22d3ee] font-semibold text-[#0a0e14]'
                  : 'border border-white/10 text-[#8b949e] hover:text-[#e6edf3]'
              }`}
            >
              02 // CONTACT &amp; RESUME
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="rounded-lg border border-white/15 p-1.5 text-[#8b949e] transition hover:border-[#22d3ee] hover:text-[#22d3ee]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {mode === 'about' ? (
          <div className="mt-5 space-y-6">
            <div>
              <h2 className="font-['Space_Grotesk'] text-2xl font-bold text-[#e6edf3]">
                {PROFILE.name}
              </h2>
              <p className="mt-1 font-mono text-xs text-[#22d3ee]">{PROFILE.tagline}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#8b949e]">{PROFILE.bio}</p>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#22d3ee]">
                Looking For
              </h3>
              <ul className="mt-2 space-y-1.5 text-sm text-[#e6edf3]">
                {PROFILE.lookingFor.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22d3ee]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {PROFILE.skills.map((group) => (
                <div
                  key={group.group}
                  className="rounded-xl border border-white/10 bg-[#0a0e14]/70 p-4"
                >
                  <h4 className="font-['Space_Grotesk'] text-sm font-semibold text-[#e6edf3]">
                    {group.group}
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded border border-[#22d3ee]/20 bg-[#22d3ee]/5 px-2 py-0.5 font-mono text-xs text-[#22d3ee]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            <div className="space-y-3">
              <h2 className="font-['Space_Grotesk'] text-xl font-bold text-[#e6edf3]">
                Direct Channels
              </h2>
              <p className="text-sm text-[#8b949e]">
                Reach out for robotics internships, IIT research collaborations, or engineering builds.
              </p>

              <div className="space-y-2.5 pt-2">
                <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#0a0e14] px-3.5 py-2.5">
                  <a
                    href={PROFILE.links.email}
                    className="flex items-center gap-2.5 text-sm text-[#e6edf3] hover:text-[#22d3ee]"
                  >
                    <Mail className="h-4 w-4 text-[#22d3ee]" />
                    <span>{PROFILE.links.emailDisplay}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 rounded border border-white/10 px-2 py-1 font-mono text-[11px] text-[#8b949e] hover:border-[#22d3ee] hover:text-[#22d3ee]"
                  >
                    {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent('contact_click', { channel: 'github' })}
                  className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-[#0a0e14] px-3.5 py-2.5 text-sm text-[#e6edf3] transition hover:border-[#22d3ee]/50 hover:text-[#22d3ee]"
                >
                  <Github className="h-4 w-4 text-[#22d3ee]" />
                  <span>github.com/RishabhRana37</span>
                </a>

                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent('contact_click', { channel: 'linkedin' })}
                  className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-[#0a0e14] px-3.5 py-2.5 text-sm text-[#e6edf3] transition hover:border-[#22d3ee]/50 hover:text-[#22d3ee]"
                >
                  <Linkedin className="h-4 w-4 text-[#22d3ee]" />
                  <span>LinkedIn</span>
                </a>
              </div>

              <a
                href={PROFILE.links.resumeUrl}
                download
                onClick={() => trackEvent('resume_click', { source: '3d_contact_modal' })}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#22d3ee] px-4 py-2.5 text-sm font-semibold text-[#0a0e14] transition hover:bg-[#67e8f9]"
              >
                <Download className="h-4 w-4" />
                Download Resume (PDF)
              </a>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 rounded-xl border border-white/10 bg-[#0a0e14]/70 p-4">
              <h3 className="font-['Space_Grotesk'] text-base font-semibold text-[#e6edf3]">
                Quick Message
              </h3>
              <input
                type="text"
                required
                placeholder="Your Name"
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                className="w-full rounded-lg border border-white/15 bg-[#0d1117] px-3 py-2 text-sm text-[#e6edf3] placeholder-[#8b949e]/60 focus:border-[#22d3ee] focus:outline-none"
              />
              <input
                type="email"
                required
                placeholder="Your Email"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                className="w-full rounded-lg border border-white/15 bg-[#0d1117] px-3 py-2 text-sm text-[#e6edf3] placeholder-[#8b949e]/60 focus:border-[#22d3ee] focus:outline-none"
              />
              <textarea
                rows={3}
                required
                placeholder="Message..."
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                className="w-full rounded-lg border border-white/15 bg-[#0d1117] px-3 py-2 text-sm text-[#e6edf3] placeholder-[#8b949e]/60 focus:border-[#22d3ee] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#22d3ee]/40 bg-[#22d3ee]/10 px-4 py-2 text-sm font-medium text-[#22d3ee] transition hover:bg-[#22d3ee]/20"
              >
                <Send className="h-4 w-4" />
                {sent ? 'Mail Client Opened' : 'Send Message'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
