import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  Cpu,
  Download,
  Github,
  Linkedin,
  Mail,
  ShoppingBag,
} from 'lucide-react';
import portfolioJson from './data/portfolio.json';
import { CollectionFilter, PortfolioData, StoreProject } from './types/portfolio';
import { HeroLaptopStage } from './components/HeroLaptopStage';
import { LaptopIntroOverlay } from './components/LaptopIntroOverlay';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import {
  detectIsMobile,
  detectReducedMotion,
  detectWebGL2Support,
} from './utils/webgl';

const data = portfolioJson as PortfolioData;
const FILTERS: CollectionFilter[] = ['All', 'AI', 'Robotics', 'Web', 'Hardware'];

export function App() {
  const [webglSupported] = useState(() => detectWebGL2Support());
  const [isMobile] = useState(() => detectIsMobile());
  const [reducedMotion, setReducedMotion] = useState(() => detectReducedMotion());

  // Intro runs once per session (skippable)
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (detectReducedMotion() || !detectWebGL2Support()) return false;
    return !sessionStorage.getItem('rr_intro_seen');
  });

  const [activeFilter, setActiveFilter] = useState<CollectionFilter>('All');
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

  const workProjects = useMemo(() => {
    if (activeFilter === 'All') {
      return data.projects.filter((p) => p.featured);
    }
    return data.projects.filter((p) => p.collections.includes(activeFilter));
  }, [activeFilter]);

  const labProjects = useMemo(() => data.projects.filter((p) => p.lab), []);

  return (
    <div className="min-h-screen bg-[#f6f6f7] text-[#111827]">
      {/* Decorative 6-Second Laptop Intro (aria-hidden for screen readers) */}
      {showIntro && (
        <LaptopIntroOverlay
          isMobile={isMobile}
          onComplete={handleIntroComplete}
        />
      )}

      {/* Announcement Bar */}
      <div className="bg-[#111827] px-4 py-2 text-center font-mono text-xs text-white">
        {data.announcement}
      </div>

      {/* Shopify-style Header */}
      <header className="sticky top-0 z-30 border-b border-black/10 bg-[#f6f6f7]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a
            href="#hero"
            className="font-['Space_Grotesk'] text-lg font-bold tracking-tight text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#008060]"
          >
            {data.profile.brand}
            <span className="ml-1.5 font-mono text-xs font-medium text-[#008060]">
              // STORE
            </span>
          </a>

          <nav aria-label="Storefront navigation" className="hidden items-center gap-6 md:flex">
            <a
              href="#work"
              className="text-sm font-medium text-[#374151] transition hover:text-[#008060] focus:outline-none focus:ring-2 focus:ring-[#008060]"
            >
              Work
            </a>
            <a
              href="#lab"
              className="text-sm font-medium text-[#374151] transition hover:text-[#008060] focus:outline-none focus:ring-2 focus:ring-[#008060]"
            >
              Lab
            </a>
            <a
              href="#about"
              className="text-sm font-medium text-[#374151] transition hover:text-[#008060] focus:outline-none focus:ring-2 focus:ring-[#008060]"
            >
              About
            </a>
            <a
              href="#contact"
              className="text-sm font-medium text-[#374151] transition hover:text-[#008060] focus:outline-none focus:ring-2 focus:ring-[#008060]"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={data.profile.resumeUrl}
              download
              className="hidden items-center gap-1.5 rounded-lg border border-black/15 bg-white px-3 py-1.5 font-mono text-xs font-medium text-[#111827] transition hover:border-[#008060] hover:text-[#008060] focus:outline-none focus:ring-2 focus:ring-[#008060] sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              Resume
            </a>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open cart with ${cart.length} saved projects`}
              className="relative inline-flex items-center gap-2 rounded-lg bg-[#111827] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#008060] focus:outline-none focus:ring-2 focus:ring-[#008060] focus:ring-offset-2"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Cart</span>
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#008060] px-1.5 font-mono text-[11px] text-white">
                {cart.length}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero / Homepage Banner */}
        <section id="hero" className="py-10 sm:py-14">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-block rounded-full border border-[#008060]/30 bg-[#008060]/10 px-3 py-1 font-mono text-xs font-medium text-[#00664d]">
                {data.profile.role}
              </span>
              <h1 className="mt-4 font-['Space_Grotesk'] text-4xl font-bold tracking-tight text-[#111827] sm:text-5xl">
                Engineering that ships like a product.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#4b5563]">
                {data.profile.pitch}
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
                  Open Cart ({cart.length})
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <HeroLaptopStage
                webglSupported={webglSupported}
                isMobile={isMobile}
                reducedMotion={reducedMotion}
                activeScreenTitle={hoveredProject ? hoveredProject.title : data.profile.brand}
                activeScreenSubtitle={
                  hoveredProject ? hoveredProject.sku : 'ROBOTICS · EDGE-AI · SYSTEMS'
                }
                onReplayIntro={() => setShowIntro(true)}
              />
            </div>
          </div>
        </section>

        {/* Work — Product Grid + Collections Filter Chips */}
        <section id="work" className="border-t border-black/10 py-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#008060]">
                CATALOG // FEATURED WORK
              </p>
              <h2 className="mt-1 font-['Space_Grotesk'] text-3xl font-bold text-[#111827]">
                Projects as Products
              </h2>
            </div>

            {/* Spring-physics Collection Filter Chips */}
            <div
              role="group"
              aria-label="Filter projects by collection"
              className="flex flex-wrap gap-2"
            >
              {FILTERS.map((filter) => {
                const active = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`relative rounded-full px-4 py-1.5 font-mono text-xs font-medium transition focus:outline-none focus:ring-2 focus:ring-[#008060] ${
                      active ? 'text-white' : 'bg-white text-[#374151] hover:bg-black/5'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="activeFilterPill"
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

          {/* Two-column Storefront Product Grid */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {workProjects.map((project) => (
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

        {/* Lab — Hardware & Robotics Collection */}
        <section id="lab" className="border-t border-black/10 py-14">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#008060]">
            <Cpu className="h-4 w-4" />
            <span>COLLECTION // HARDWARE &amp; ROBOTICS LAB</span>
          </div>
          <h2 className="mt-1 font-['Space_Grotesk'] text-3xl font-bold text-[#111827]">
            Autonomous Vehicles &amp; Embedded Builds
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#4b5563]">
            Physical systems built for desert autonomy, aerial/underwater robotics, and
            high-speed closed-loop control.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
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

        {/* About — Bio, Roles & Timeline */}
        <section id="about" className="border-t border-black/10 py-14">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#008060]">
                ABOUT // OPERATOR
              </p>
              <h2 className="mt-1 font-['Space_Grotesk'] text-3xl font-bold text-[#111827]">
                {data.profile.name}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#374151]">
                {data.profile.bio}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={data.profile.resumeUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-lg bg-[#111827] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#008060]"
                >
                  <Download className="h-4 w-4" />
                  Download Resume (PDF)
                </a>
                <button
                  type="button"
                  onClick={() => setCartOpen(true)}
                  className="inline-flex items-center gap-2 rounded-lg border border-black/15 bg-white px-4 py-2.5 text-sm font-semibold text-[#111827] transition hover:border-[#008060]"
                >
                  Checkout / Contact
                </button>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              {data.roles.map((role) => (
                <div
                  key={role.org}
                  className="rounded-xl border border-black/10 bg-white p-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-['Space_Grotesk'] text-lg font-bold text-[#111827]">
                      {role.org} — <span className="text-[#008060]">{role.title}</span>
                    </h3>
                    <span className="font-mono text-xs text-[#6b7280]">{role.period}</span>
                  </div>
                  <p className="mt-2 text-sm text-[#4b5563]">{role.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Shopify-style Footer */}
      <footer id="contact" className="border-t border-black/10 bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-2">
          <div>
            <p className="font-['Space_Grotesk'] text-lg font-bold text-[#111827]">
              {data.profile.brand} // UPDATES
            </p>
            <p className="mt-1.5 max-w-md text-sm text-[#4b5563]">
              Get notified when new robotics builds, open-source releases, or case studies drop.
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
                {subscribed ? 'Joined ✓' : 'Subscribe'}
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
                GitHub
              </a>
              <a
                href={data.profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 bg-[#f6f6f7] px-3 py-2 text-xs font-medium text-[#111827] hover:border-[#008060]"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={`mailto:${data.profile.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 bg-[#f6f6f7] px-3 py-2 text-xs font-medium text-[#111827] hover:border-[#008060]"
              >
                <Mail className="h-4 w-4" />
                Email
              </a>
            </div>
            <p className="mt-6 font-mono text-xs text-[#6b7280]">
              © {new Date().getFullYear()} {data.profile.name}. Built with React Three Fiber &amp;
              Framer Motion.
            </p>
          </div>
        </div>
      </footer>

      {/* Cart Drawer (Checkout) */}
      <CartDrawer
        open={cartOpen}
        items={cart}
        emailTarget={data.profile.email}
        onClose={() => setCartOpen(false)}
        onRemoveItem={(id) => setCart((prev) => prev.filter((i) => i.id !== id))}
        onClearCart={() => setCart([])}
      />

      {/* Project Case Study Modal */}
      {detailProject && (
        <ProductDetailModal
          project={detailProject}
          isSaved={cart.some((c) => c.id === detailProject.id)}
          onToggleSave={toggleCartItem}
          onClose={() => setDetailProject(null)}
        />
      )}
    </div>
  );
}

export default App;
