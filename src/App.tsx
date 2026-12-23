import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  Award,
  Cpu,
  Download,
  Github,
  Linkedin,
  Mail,
  Search,
  ShoppingBag,
} from 'lucide-react';
import portfolioJson from './data/portfolio.json';
import { CollectionFilter, PortfolioData, StoreProject } from './types/portfolio';
import { HeroLaptopStage } from './components/HeroLaptopStage';
import { ProductCard } from './components/ProductCard';
import {
  detectIsMobile,
  detectReducedMotion,
  detectWebGL2Support,
} from './utils/webgl';

const LaptopIntroOverlay = lazy(() =>
  import('./components/LaptopIntroOverlay').then((m) => ({
    default: m.LaptopIntroOverlay,
  }))
);
const ProductDetailModal = lazy(() =>
  import('./components/ProductDetailModal').then((m) => ({
    default: m.ProductDetailModal,
  }))
);
const CartDrawer = lazy(() =>
  import('./components/CartDrawer').then((m) => ({ default: m.CartDrawer }))
);

const data = portfolioJson as PortfolioData;
const FILTERS: CollectionFilter[] = [
  'All',
  'AI/ML',
  'Robotics & Embedded',
  'Web & Backend',
  'Databases',
];

export function App() {
  const [webglSupported] = useState(() => detectWebGL2Support());
  const [isMobile] = useState(() => detectIsMobile());
  const [reducedMotion, setReducedMotion] = useState(() => detectReducedMotion());

  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (detectReducedMotion() || !detectWebGL2Support()) return false;
    return !sessionStorage.getItem('rr_intro_seen');
  });

  const [activeFilter, setActiveFilter] = useState<CollectionFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<StoreProject[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [detailProject, setDetailProject] = useState<StoreProject | null>(null);
  const [hoveredProject, setHoveredProject] = useState<StoreProject | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (detailProject) setDetailProject(null);
        else if (cartOpen) setCartOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [detailProject, cartOpen]);

  const handleIntroComplete = () => {
    sessionStorage.setItem('rr_intro_seen', '1');
    setShowIntro(false);
  };

  const toggleCartItem = (project: StoreProject) => {
    setCart((prev) =>
      prev.some((p) => p.id === project.id)
        ? prev.filter((p) => p.id !== project.id)
        : [...prev, project]
    );
  };

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return data.projects.filter((p) => {
      const matchesCategory =
        activeFilter === 'All' || p.collections.includes(activeFilter);
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.variants.some((v) => v.toLowerCase().includes(q))
      );
    });
  }, [activeFilter, searchQuery]);

  const labProjects = useMemo(() => data.projects.filter((p) => p.lab), []);

  return (
    <div className="min-h-screen bg-[#f6f6f7] text-[#111827]">
      {/* Decorative 6-Second Laptop Intro */}
      {showIntro && (
        <Suspense fallback={<div className="fixed inset-0 z-50 bg-[#050608]" />}>
          <LaptopIntroOverlay
            isMobile={isMobile}
            onComplete={handleIntroComplete}
          />
        </Suspense>
      )}

      {/* Top Bar: Announcement + Search + Start a project CTA */}
      <div className="border-b border-white/10 bg-[#111827] text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6">
          <p className="font-mono text-xs text-emerald-300">{data.announcement}</p>

          <div className="flex flex-1 items-center justify-end gap-3 sm:flex-initial">
            <div className="relative w-full max-w-[220px] sm:w-56">
              <label htmlFor="store-search" className="sr-only">
                Search projects and skills
              </label>
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
              <input
                id="store-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search builds, ROS, FastAPI..."
                className="w-full rounded-md border border-white/15 bg-white/10 py-1 pl-8 pr-2.5 text-xs text-white placeholder-zinc-400 focus:border-[#008060] focus:bg-white/15 focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="shrink-0 rounded-md bg-[#008060] px-3 py-1.5 font-mono text-xs font-semibold text-white transition hover:bg-[#00664d] focus:outline-none focus:ring-2 focus:ring-white"
            >
              Start a project
            </button>
          </div>
        </div>
      </div>

      {/* Nav Row Under Top Bar */}
      <header className="sticky top-0 z-30 border-b border-black/10 bg-[#f6f6f7]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a
            href="#hero"
            className="font-['Space_Grotesk'] text-lg font-bold tracking-tight text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#008060]"
          >
            {data.profile.brand}
            <span className="ml-2 hidden font-mono text-xs font-normal text-[#4b5563] sm:inline">
              {data.profile.education}
            </span>
          </a>

          <nav aria-label="Primary navigation" className="flex items-center gap-4 sm:gap-6">
            <a
              href="#work"
              className="text-sm font-medium text-[#1f2937] transition hover:text-[#008060] focus:outline-none focus:ring-2 focus:ring-[#008060]"
            >
              Work
            </a>
            <a
              href="#lab"
              className="text-sm font-medium text-[#1f2937] transition hover:text-[#008060] focus:outline-none focus:ring-2 focus:ring-[#008060]"
            >
              Lab
            </a>
            <a
              href="#about"
              className="text-sm font-medium text-[#1f2937] transition hover:text-[#008060] focus:outline-none focus:ring-2 focus:ring-[#008060]"
            >
              About
            </a>
            <a
              href="#contact"
              className="text-sm font-medium text-[#1f2937] transition hover:text-[#008060] focus:outline-none focus:ring-2 focus:ring-[#008060]"
            >
              Contact
            </a>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open cart with ${cart.length} saved projects`}
              className="inline-flex items-center gap-2 rounded-lg bg-[#111827] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#008060] focus:outline-none focus:ring-2 focus:ring-[#008060]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Cart</span>
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#008060] px-1.5 font-mono text-[11px] text-white">
                {cart.length}
              </span>
            </button>
          </nav>
        </div>

        {/* Category Chip Row */}
        <div className="border-t border-black/5 bg-white/80">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto px-4 py-2 sm:px-6"
          >
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => {
                    setActiveFilter(filter);
                    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`relative shrink-0 rounded-full px-3.5 py-1 font-mono text-xs font-medium transition focus:outline-none focus:ring-2 focus:ring-[#008060] ${
                    active ? 'text-white' : 'bg-[#f6f6f7] text-[#374151] hover:bg-black/5'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="categoryChipPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#111827]"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero Section */}
        <section id="hero" className="py-10 sm:py-14">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full border border-[#008060]/30 bg-[#008060]/10 px-3 py-1 font-mono text-xs font-medium text-[#00664d]">
                {data.profile.subhead}
              </span>
              <h1 className="mt-4 font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-tight text-[#111827] sm:text-5xl">
                {data.profile.headline}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#4b5563]">
                {data.profile.bio}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#008060] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#00664d] focus:outline-none focus:ring-2 focus:ring-[#008060] focus:ring-offset-2"
                >
                  Shop the work
                  <ArrowDown className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setCartOpen(true)}
                  className="inline-flex items-center gap-2 rounded-lg border border-black/15 bg-white px-5 py-3 text-sm font-semibold text-[#111827] transition hover:border-black/40 focus:outline-none focus:ring-2 focus:ring-[#008060]"
                >
                  Get in touch
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroLaptopStage
                webglSupported={webglSupported}
                isMobile={isMobile}
                reducedMotion={reducedMotion}
                activeScreenTitle={
                  hoveredProject ? hoveredProject.title : data.profile.brand
                }
                activeScreenSubtitle={
                  hoveredProject
                    ? hoveredProject.sku
                    : 'APPLIED ML · EDGE-AI · ROBOTICS'
                }
                onReplayIntro={() => setShowIntro(true)}
              />
            </div>
          </div>
        </section>

        {/* Feature Section 1: Work */}
        <section id="work" className="border-t border-black/10 py-14">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-[#111827]">
                Featured Work
              </h2>
              <p className="mt-1 text-sm text-[#4b5563]">
                Applied-ML platforms, full-stack PWAs, and real-time hardware systems — inspect
                variants or add builds to your cart.
              </p>
            </div>
            <span className="font-mono text-xs text-[#4b5563]">
              Showing {filteredProjects.length} of {data.projects.length} builds
            </span>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-black/15 bg-white p-10 text-center">
              <p className="font-['Space_Grotesk'] text-lg font-semibold text-[#111827]">
                No builds match “{searchQuery}” in {activeFilter}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveFilter('All');
                  setSearchQuery('');
                }}
                className="mt-3 rounded-lg bg-[#111827] px-4 py-2 font-mono text-xs text-white"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {filteredProjects.map((project) => (
                <ProductCard
                  key={project.id}
                  project={project}
                  isSaved={cart.some((c) => c.id === project.id)}
                  onToggleSave={toggleCartItem}
                  onOpenDetail={setDetailProject}
                  onHoverPreview={setHoveredProject}
                />
              ))}
            </div>
          )}
        </section>

        {/* Feature Section 2: Lab (Hardware & Robotics) */}
        <section id="lab" className="border-t border-black/10 py-14">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#008060]">
            <Cpu className="h-4 w-4" />
            <span>HARDWARE &amp; ROBOTICS COLLECTION</span>
          </div>
          <h2 className="mt-1 font-['Space_Grotesk'] text-3xl font-bold text-[#111827]">
            The Robotics Lab
          </h2>
          <p className="mt-1 text-sm text-[#4b5563]">
            URC 2027 rover electronics &amp; ROS systems and embedded ESP32 PID robotics.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {labProjects.map((project) => (
              <ProductCard
                key={project.id}
                project={project}
                isSaved={cart.some((c) => c.id === project.id)}
                onToggleSave={toggleCartItem}
                onOpenDetail={setDetailProject}
                onHoverPreview={setHoveredProject}
              />
            ))}
          </div>
        </section>

        {/* Feature Section 3: About, Roles, Achievements & Skills */}
        <section id="about" className="border-t border-black/10 py-14">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-[#111827]">
                About &amp; Experience
              </h2>
              <p className="mt-1 text-sm text-[#4b5563]">{data.profile.education}</p>
              <p className="mt-4 text-base leading-relaxed text-[#374151]">
                {data.profile.bio}
              </p>

              {/* Skills as Filter Groups */}
              <div className="mt-8 space-y-4">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#008060]">
                  Skills by Collection
                </h3>
                {data.skillGroups.map((group) => (
                  <div
                    key={group.category}
                    className="rounded-xl border border-black/10 bg-white p-4"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setActiveFilter(group.category);
                        document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="font-['Space_Grotesk'] text-sm font-bold text-[#111827] hover:text-[#008060] focus:outline-none focus:underline"
                    >
                      {group.category} →
                    </button>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded border border-black/10 bg-[#f6f6f7] px-2 py-0.5 font-mono text-[11px] text-[#1f2937]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={data.profile.resumeUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-lg bg-[#111827] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#008060]"
                >
                  <Download className="h-4 w-4" />
                  Download Resume (PDF)
                </a>
              </div>
            </div>

            <div className="space-y-8 lg:col-span-7">
              {/* Roles */}
              <div>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#008060]">
                  Roles &amp; Open Source
                </h3>
                <div className="mt-3 space-y-3">
                  {data.roles.map((role) => (
                    <div
                      key={role.org}
                      className="rounded-xl border border-black/10 bg-white p-4 shadow-xs"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-['Space_Grotesk'] text-base font-bold text-[#111827]">
                          {role.org} —{' '}
                          <span className="text-[#008060]">{role.title}</span>
                        </h4>
                        <span className="font-mono text-xs text-[#4b5563]">
                          {role.period}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-[#4b5563]">{role.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Achievements & Certifications */}
              <div>
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#008060]">
                  <Award className="h-4 w-4" />
                  <span>Achievements &amp; Certifications</span>
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {data.achievements.map((ach) => (
                    <div
                      key={ach.title}
                      className="rounded-xl border border-black/10 bg-white p-4"
                    >
                      <span className="font-mono text-[11px] text-[#008060]">
                        {ach.date}
                      </span>
                      <h4 className="mt-1 font-['Space_Grotesk'] text-sm font-bold text-[#111827]">
                        {ach.title}
                      </h4>
                      <p className="mt-1 text-xs text-[#4b5563]">{ach.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="contact" className="border-t border-black/10 bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-2">
          <div>
            <p className="font-['Space_Grotesk'] text-lg font-bold text-[#111827]">
              Stay in the loop
            </p>
            <p className="mt-1.5 max-w-md text-sm text-[#4b5563]">
              Subscribe for updates on new robotics hardware, applied-ML releases, and
              hackathon write-ups.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubscribed(true);
                setNewsletterEmail('');
              }}
              className="mt-4 flex max-w-md gap-2"
            >
              <label htmlFor="footer-newsletter" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter"
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="you@domain.com"
                className="flex-1 rounded-lg border border-black/15 bg-[#f6f6f7] px-3.5 py-2 text-sm text-[#111827] focus:border-[#008060] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-lg bg-[#111827] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#008060] focus:outline-none focus:ring-2 focus:ring-[#008060]"
              >
                {subscribed ? 'Subscribed ✓' : 'Subscribe'}
              </button>
            </form>
          </div>

          <div className="flex flex-col justify-between md:items-end">
            <div className="flex flex-wrap gap-3">
              <a
                href={data.profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 bg-[#f6f6f7] px-3 py-2 text-xs font-medium text-[#111827] hover:border-[#008060]"
              >
                <Github className="h-4 w-4" />
                github.com/RishabhRana37
              </a>
              <a
                href={data.profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 bg-[#f6f6f7] px-3 py-2 text-xs font-medium text-[#111827] hover:border-[#008060]"
              >
                <Linkedin className="h-4 w-4" />
                linkedin.com/in/rishabh-rana-37
              </a>
              <a
                href={`mailto:${data.profile.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 bg-[#f6f6f7] px-3 py-2 text-xs font-medium text-[#111827] hover:border-[#008060]"
              >
                <Mail className="h-4 w-4" />
                Email
              </a>
            </div>
            <p className="mt-6 font-mono text-xs text-[#4b5563]">
              © {new Date().getFullYear()} {data.profile.name} · Manipal University Jaipur.
            </p>
          </div>
        </div>
      </footer>

      {/* Lazy-loaded Cart Drawer & Detail Modal */}
      <Suspense fallback={null}>
        <CartDrawer
          open={cartOpen}
          items={cart}
          emailTarget={data.profile.email}
          onClose={() => setCartOpen(false)}
          onRemoveItem={(id) => setCart((prev) => prev.filter((i) => i.id !== id))}
          onClearCart={() => setCart([])}
        />
      </Suspense>

      {detailProject && (
        <Suspense fallback={null}>
          <ProductDetailModal
            project={detailProject}
            isSaved={cart.some((c) => c.id === detailProject.id)}
            onToggleSave={toggleCartItem}
            onClose={() => setDetailProject(null)}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
