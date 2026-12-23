import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ShoppingBag, Trash2, X } from 'lucide-react';
import { StoreProject } from '../types/portfolio';

interface CartDrawerProps {
  open: boolean;
  items: StoreProject[];
  emailTarget: string;
  onClose: () => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  emailTarget,
  onClose,
  onRemoveItem,
  onClearCart,
}) => {
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const savedTitles = items.map((i) => `- ${i.title} (${i.sku})`).join('\n');
    const subject = encodeURIComponent(
      `[Portfolio Checkout] Inquiry from ${form.name || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Message:\n${form.message}\n\nSaved Projects (${items.length}):\n${
        savedTitles || 'None selected'
      }\n\nReply to: ${form.email}`
    );
    window.location.href = `mailto:${emailTarget}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs"
          />

          {/* Spring-animated Drawer */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Saved Projects Cart"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="fixed bottom-0 right-0 top-0 z-50 flex w-full max-w-md flex-col bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-black/10 px-6 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#008060]" />
                <h2 className="font-['Space_Grotesk'] text-lg font-bold text-[#111827]">
                  Saved Projects ({items.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close cart drawer"
                className="rounded-lg p-1.5 text-[#4b5563] transition hover:bg-black/5 hover:text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#008060]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="rounded-xl border border-dashed border-black/15 bg-[#f6f6f7] p-8 text-center">
                  <p className="font-['Space_Grotesk'] text-base font-semibold text-[#111827]">
                    Your cart is empty
                  </p>
                  <p className="mt-1 text-sm text-[#4b5563]">
                    Click “Add to cart” on any project to shortlist it, or check out directly to
                    send a message.
                  </p>
                </div>
              ) : (
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-start justify-between gap-3 rounded-xl border border-black/10 bg-[#f6f6f7] p-3.5"
                    >
                      <div>
                        <span className="font-mono text-[10px] text-[#00664d]">
                          {item.sku}
                        </span>
                        <h3 className="font-['Space_Grotesk'] text-sm font-bold text-[#111827]">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#4b5563]">{item.tagline}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.title}`}
                        className="rounded p-1 text-[#6b7280] transition hover:bg-black/5 hover:text-rose-600 focus:outline-none focus:ring-2 focus:ring-[#008060]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {/* Checkout Contact Form */}
              {checkoutOpen && (
                <form
                  onSubmit={handleCheckoutSubmit}
                  className="mt-6 space-y-3.5 rounded-xl border border-[#008060]/30 bg-[#f6f6f7] p-4"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-['Space_Grotesk'] text-base font-bold text-[#111827]">
                      Checkout // Send Inquiry
                    </h3>
                    {submitted && (
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-[#008060]">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Ready
                      </span>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="block font-mono text-[11px] uppercase text-[#4b5563]"
                    >
                      Name
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Recruiter / Professor / Founder"
                      className="mt-1 w-full rounded-lg border border-black/15 bg-white px-3 py-2 text-sm text-[#111827] focus:border-[#008060] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="checkout-email"
                      className="block font-mono text-[11px] uppercase text-[#4b5563]"
                    >
                      Email
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                      className="mt-1 w-full rounded-lg border border-black/15 bg-white px-3 py-2 text-sm text-[#111827] focus:border-[#008060] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="checkout-msg"
                      className="block font-mono text-[11px] uppercase text-[#4b5563]"
                    >
                      Message
                    </label>
                    <textarea
                      id="checkout-msg"
                      rows={3}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Let's discuss internships, research, or a build..."
                      className="mt-1 w-full rounded-lg border border-black/15 bg-white px-3 py-2 text-sm text-[#111827] focus:border-[#008060] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#008060] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#00664d] focus:outline-none focus:ring-2 focus:ring-[#008060]"
                  >
                    Complete Checkout (Send Email)
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-black/10 bg-[#f6f6f7] px-6 py-4">
              <div className="mb-3 flex items-center justify-between text-xs text-[#4b5563]">
                <span>Selected builds</span>
                <span className="font-mono font-semibold text-[#111827]">
                  {items.length} item{items.length === 1 ? '' : 's'}
                </span>
              </div>
              <div className="flex gap-2">
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="rounded-lg border border-black/15 bg-white px-3 py-2.5 font-mono text-xs text-[#4b5563] hover:text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#008060]"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setCheckoutOpen((v) => !v)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#111827] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#008060] focus:outline-none focus:ring-2 focus:ring-[#008060]"
                >
                  {checkoutOpen ? 'Hide Checkout Form' : 'Check out'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
