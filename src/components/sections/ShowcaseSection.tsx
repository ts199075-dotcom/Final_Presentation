import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Image as ImageIcon, Maximize2, X } from 'lucide-react';
import type { ScreenshotPlaceholder } from '../../data/presentationData';
import { KineticHeading } from '../MotionPrimitives';

interface ShowcaseSectionProps {
  screenshots: ScreenshotPlaceholder[];
}

export function ShowcaseSection({ screenshots }: ShowcaseSectionProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [previewIdx, setPreviewIdx] = useState<number | null>(null);

  const previewItem = previewIdx !== null ? screenshots[previewIdx] ?? null : null;

  useEffect(() => {
    if (previewIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPreviewIdx(null);
      } else if (e.key === 'ArrowRight') {
        setPreviewIdx((prev) => (prev === null ? null : (prev + 1) % screenshots.length));
      } else if (e.key === 'ArrowLeft') {
        setPreviewIdx((prev) =>
          prev === null ? null : (prev - 1 + screenshots.length) % screenshots.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewIdx, screenshots.length]);

  const scrollGallery = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const offset = direction === 'left' ? -400 : 400;
    el.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <section
      id="showcase"
      className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-amber-300 tracking-wide">
              End-to-End Platform Walkthrough · {screenshots.length} Key Screens
            </p>
            <KineticHeading
              as="h2"
              text="From sign-in to company-wide oversight."
              className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
            />
            <p className="mt-3 text-base text-slate-300">
              Follow the complete operational journey step by step—starting from employee login,
              daily attendance, overtime, team tasks, HR, and finance, all the way to the Admin
              executive overview.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => scrollGallery('left')}
              aria-label="Scroll gallery left"
              className="w-10 h-10 rounded-xl glass-panel glass-panel-hover flex items-center justify-center text-slate-200"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => scrollGallery('right')}
              aria-label="Scroll gallery right"
              className="w-10 h-10 rounded-xl glass-panel glass-panel-hover flex items-center justify-center text-slate-200"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* Horizontal Interactive Walkthrough Gallery */}
        <div
          ref={scrollContainerRef}
          className="mt-10 flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory"
        >
          {screenshots.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: Math.min(idx * 0.05, 0.3) }}
              whileHover={{ y: -6 }}
              className="snap-start shrink-0 w-[86vw] sm:w-[420px] rounded-2xl glass-panel glass-panel-hover overflow-hidden flex flex-col justify-between group"
            >
              <div className="relative aspect-[16/10] bg-[#13101A] overflow-hidden border-b border-white/[0.08]">
                {item.imageUrl ? (
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain p-2 transition-transform duration-500 group-hover:scale-105 cursor-pointer"
                    onClick={() => setPreviewIdx(idx)}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-amber-950/25 via-[#0B0910] to-orange-950/20">
                    <div className="w-12 h-12 rounded-2xl bg-white/[0.05] border border-amber-400/20 flex items-center justify-center text-amber-300">
                      <ImageIcon className="w-6 h-6" />
                    </div>
                    <p className="mt-3 text-xs font-mono-tabular text-amber-300">
                      Screen {item.index}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">{item.moduleRef}</p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setPreviewIdx(idx)}
                  aria-label={`Fullscreen preview for ${item.title}`}
                  className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-black/65 hover:bg-amber-400 hover:text-[#070609] text-white border border-white/15 flex items-center justify-center backdrop-blur-md transition-colors"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-[11px] font-mono-tabular text-amber-300">
                    {item.moduleRef}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {item.caption}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/[0.07]">
                  <span className="text-[11px] font-mono-tabular text-slate-400">
                    {item.index} / {String(screenshots.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPreviewIdx(idx)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300 hover:text-amber-200 transition-colors"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Fullscreen Preview</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Fullscreen Preview Lightbox */}
      <AnimatePresence>
        {previewItem && previewIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewIdx(null)}
            className="fixed inset-0 z-50 bg-black/88 backdrop-blur-lg flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="preview-modal-title"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl rounded-3xl glass-panel overflow-hidden shadow-2xl max-h-[92vh] flex flex-col"
            >
              <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-4 border-b border-white/10">
                <div className="min-w-0">
                  <p className="text-xs font-mono-tabular text-amber-300 truncate">
                    {previewItem.moduleRef} · ({previewItem.index} /{' '}
                    {String(screenshots.length).padStart(2, '0')})
                  </p>
                  <h3
                    id="preview-modal-title"
                    className="font-display text-base sm:text-lg font-bold text-white truncate"
                  >
                    {previewItem.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewIdx((prev) =>
                        prev === null ? 0 : (prev - 1 + screenshots.length) % screenshots.length,
                      )
                    }
                    aria-label="Previous screen"
                    className="w-9 h-9 rounded-lg bg-white/[0.06] hover:bg-white/[0.14] flex items-center justify-center text-white transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewIdx((prev) =>
                        prev === null ? 0 : (prev + 1) % screenshots.length,
                      )
                    }
                    aria-label="Next screen"
                    className="w-9 h-9 rounded-lg bg-white/[0.06] hover:bg-white/[0.14] flex items-center justify-center text-white transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewIdx(null)}
                    aria-label="Close fullscreen preview"
                    className="w-9 h-9 rounded-lg bg-white/[0.06] hover:bg-white/[0.14] flex items-center justify-center text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="relative bg-[#070609] flex items-center justify-center p-3 sm:p-5 flex-1 min-h-[240px] overflow-hidden">
                {previewItem.imageUrl ? (
                  <img
                    src={previewItem.imageUrl}
                    alt={previewItem.title}
                    referrerPolicy="no-referrer"
                    className="max-h-[60vh] w-auto max-w-full object-contain rounded-lg"
                  />
                ) : (
                  <div className="text-center p-8">
                    <ImageIcon className="w-12 h-12 text-amber-400/75 mx-auto" />
                    <p className="mt-4 font-display text-xl font-semibold text-white">
                      Screen {previewItem.index}
                    </p>
                  </div>
                )}
              </div>

              <div className="px-4 sm:px-6 py-4 border-t border-white/10 bg-white/[0.02]">
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {previewItem.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
