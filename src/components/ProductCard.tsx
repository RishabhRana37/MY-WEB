import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Plus } from 'lucide-react';
import { StoreProject } from '../types/portfolio';

interface ProductCardProps {
  project: StoreProject;
  isSaved: boolean;
  onToggleSave: (project: StoreProject) => void;
  onOpenDetail: (project: StoreProject) => void;
  onHoverPreview?: (project: StoreProject | null) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  project,
  isSaved,
  onToggleSave,
  onOpenDetail,
  onHoverPreview,
}) => {
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 8, ry: x * 8 });
  };

  return (
    <article
      onMouseEnter={() => onHoverPreview?.(project)}
      onMouseLeave={() => {
        setTilt({ rx: 0, ry: 0 });
        onHoverPreview?.(null);
      }}
      className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm transition-shadow hover:shadow-lg"
    >
      {/* Cover Visual with 3D Hover Preview */}
      <div
        onMouseMove={handleMouseMove}
        onClick={() => onOpenDetail(project)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenDetail(project);
          }
        }}
        aria-label={`View case study for ${project.title}`}
        className="relative h-56 cursor-pointer overflow-hidden bg-[#0b0e14] p-5 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#008060] sm:h-60"
        style={{ perspective: '900px' }}
      >
        <div
          className={`flex h-full w-full flex-col justify-between rounded-xl bg-gradient-to-br ${project.coverGradient} p-5 text-white transition-transform duration-200 ease-out group-hover:scale-[1.03]`}
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] tracking-wider text-white/75">
              {project.sku}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-white backdrop-blur-sm">
              Case Study <ArrowUpRight className="h-3 w-3" />
            </span>
          </div>

          <div>
            <div
              className="mb-2 h-1 w-10 rounded-full"
              style={{ backgroundColor: project.accent }}
            />
            <p className="font-['Space_Grotesk'] text-2xl font-bold tracking-tight">
              {project.title}
            </p>
            <p className="mt-1 font-mono text-xs text-white/80">
              {project.variants[selectedVariant]}
            </p>
          </div>
        </div>
      </div>

      {/* Product Block Body */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-['Space_Grotesk'] text-lg font-bold text-[#111827]">
              <button
                type="button"
                onClick={() => onOpenDetail(project)}
                className="text-left hover:text-[#008060] focus:outline-none focus:underline"
              >
                {project.title}
              </button>
            </h3>
            <span className="shrink-0 font-mono text-xs font-medium text-[#4b5563]">
              {project.priceLabel}
            </span>
          </div>

          <p className="mt-1.5 text-sm leading-relaxed text-[#4b5563]">
            {project.tagline}
          </p>

          {/* Tags shown as "variants" */}
          <div className="mt-4">
            <span className="block font-mono text-[10px] uppercase tracking-wider text-[#4b5563]">
              Variants
            </span>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {project.variants.map((variant, idx) => (
                <button
                  key={variant}
                  type="button"
                  onClick={() => setSelectedVariant(idx)}
                  className={`rounded-md border px-2 py-0.5 font-mono text-[11px] transition focus:outline-none focus:ring-2 focus:ring-[#008060] ${
                    selectedVariant === idx
                      ? 'border-[#111827] bg-[#111827] text-white'
                      : 'border-black/15 bg-[#f6f6f7] text-[#1f2937] hover:border-black/40'
                  }`}
                >
                  {variant}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Actions: View case study + Add to cart */}
        <div className="mt-5 flex items-center gap-2 border-t border-black/10 pt-4">
          <button
            type="button"
            onClick={() => onOpenDetail(project)}
            className="rounded-lg border border-black/15 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#111827] transition hover:border-[#008060] hover:text-[#008060] focus:outline-none focus:ring-2 focus:ring-[#008060]"
          >
            View case study
          </button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => onToggleSave(project)}
            className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-semibold transition focus:outline-none focus:ring-2 focus:ring-[#008060] focus:ring-offset-2 ${
              isSaved
                ? 'border border-[#008060] bg-[#008060]/10 text-[#00664d]'
                : 'bg-[#111827] text-white hover:bg-[#008060]'
            }`}
          >
            {isSaved ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Saved
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" />
                Add to cart
              </>
            )}
          </motion.button>
        </div>
      </div>
    </article>
  );
};
