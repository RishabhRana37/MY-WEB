// Lightweight privacy-friendly analytics event dispatcher (F15)
// Logs cleanly in dev and integrates with Plausible / Vercel Analytics if present.

export type PortfolioEvent =
  | 'scene_interact'
  | 'project_open'
  | 'resume_click'
  | 'contact_click'
  | 'mode_switch_2d'
  | 'intro_skip';

export function trackEvent(event: PortfolioEvent, props?: Record<string, string>): void {
  if (typeof window === 'undefined') return;
  const w = window as unknown as {
    plausible?: (name: string, opts?: { props?: Record<string, string> }) => void;
    va?: (action: string, name: string, data?: Record<string, string>) => void;
  };
  if (typeof w.plausible === 'function') {
    w.plausible(event, props ? { props } : undefined);
  }
  if (typeof w.va === 'function') {
    w.va('event', event, props);
  }
}
