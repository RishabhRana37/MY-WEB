import React from 'react';
import { motion } from 'framer-motion';
import { Check, ExternalLink, Plus, X } from 'lucide-react';
import { StoreProject } from '../types/portfolio';

interface ProductDetailModalProps {
  project: StoreProject;
  isSaved: boolean;
  onToggleSave: (project: StoreProject) => void;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  project,
  isSaved,
  onToggleSave,
  onClose,
}) => {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
    >
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-black/10 pb-4">
          <div>
            <span className="font-mono text-xs font-medium text-[#008060]">
              {project.sku} · {project.priceLabel}
            </span>
            <h2 className="mt-1 font-['Space_Grotesk'] text-2xl font-bold text-[#111827] sm:text-3xl">
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product detail"
            className="rounded-lg border border-black/10 p-2 text-[#4b5563] transition hover:bg-black/5 hover:text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#008060]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 text-base text-[#4b5563]">{project.tagline}</p>

        <div className="mt-6 space-y-5 text-sm">
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#111827]">
              01 // Problem
            </h3>
            <p className="mt-1.5 leading-relaxed text-[#374151]">{project.problem}</p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#111827]">
              02 // Build
            </h3>
            <p className="mt-1.5 leading-relaxed text-[#374151]">{project.build}</p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#111827]">
              03 // Results
            </h3>
            <ul className="mt-2 space-y-1.5 text-[#374151]">
              {project.results.map((r) => (
                <li key={r} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#008060]" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#111827]">
              Stack Variants
            </h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {project.variants.map((v) => (
                <span
                  key={v}
                  className="rounded-md border border-black/10 bg-[#f6f6f7] px-2.5 py-1 font-mono text-xs text-[#111827]"
                >
                  {v}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-5">
          <div className="flex flex-wrap gap-2">
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-black/15 px-3.5 py-2 text-xs font-semibold text-[#111827] transition hover:border-[#008060] hover:text-[#008060]"
              >
                {link.label}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onToggleSave(project)}
            className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-[#008060] ${
              isSaved
                ? 'border border-[#008060] bg-[#008060]/10 text-[#00664d]'
                : 'bg-[#111827] text-white hover:bg-[#008060]'
            }`}
          >
            {isSaved ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            {isSaved ? 'Saved in Cart' : 'Add to cart'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};
