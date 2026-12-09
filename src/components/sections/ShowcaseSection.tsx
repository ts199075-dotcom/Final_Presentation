import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Image as ImageIcon, Maximize2, X } from 'lucide-react';
import type { ScreenshotPlaceholder } from '../../data/presentationData';
import { KineticHeading } from '../MotionPrimitives';

interface ShowcaseSectionProps {
  screenshots: ScreenshotPlaceholder[];
}

export function ShowcaseSection({ screenshots }: ShowcaseSectionProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [previewItem, setPreviewItem] = useState<ScreenshotPlaceholder | null>(null);

  const scrollGallery = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const offset = direction === 'left' ? -380 : 380;
    el.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <section
      id="showcase"
      className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-amber-300 tracking-wide">
              Live Project Showcase · Screen Gallery
            </p>
            <KineticHeading
              as="h2"
              text="Staffly live screens & gallery."
              className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
            />
            <p className="mt-3 text-base text-slate-300">
              Application screens displayed in sequence. Click any card to inspect it in
              fullscreen preview.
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

        {/* Horizontal Interactive Gallery */}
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
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              whileHover={{ y: -6 }}
              className="snap-start shrink-0 w-[85vw] sm:w-[400px] rounded-2xl glass-panel glass-panel-hover overflow-hidden flex flex-col justify-between group"
            >
              <div className="relative aspect-[16/10] bg-[#13101A] overflow-hidden border-b border-white/[0.08]">
                {item.imageUrl ? (
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-amber-950/25 via-[#0B0910] to-orange-950/20 transition-transform duration-500 group-hover:scale-105">
                    <div className="w-12 h-12 rounded-2xl bg-white/[0.05] border border-amber-400/20 flex items-center justify-center text-amber-300">
                      <ImageIcon className="w-6 h-6" />
                    </div>
                    <p className="mt-3 text-xs font-mono-tabular text-amber-300">
                      Screen Slot {item.index}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">{item.moduleRef}</p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setPreviewItem(item)}
                  aria-label={`Fullscreen preview for ${item.title}`}
                  className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-black/65 hover:bg-amber-400 hover:text-[#070609] text-white border border-white/15 flex items-center justify-center backdrop-blur-md transition-colors"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-[11px] font-mono-tabular text-amber-300">
                    Slot {item.index} · {item.moduleRef}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {item.caption}
                  </p>
                </div>

                <div className="flex items-center justify-end pt-3 border-t border-white/[0.07]">
                  <button
                    type="button"
                    onClick={() => setPreviewItem(item)}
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
        {previewItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewItem(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-lg flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby="preview-modal-title"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-3xl glass-panel overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-white/10">
                <div>
                  <p className="text-xs font-mono-tabular text-amber-300">
                    Slot {previewItem.index} · {previewItem.moduleRef}
                  </p>
                  <h3 id="preview-modal-title" className="font-display text-lg font-bold text-white">
                    {previewItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  aria-label="Close fullscreen preview"
                  className="w-9 h-9 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="aspect-[16/9] bg-[#070609] flex items-center justify-center p-4">
                {previewItem.imageUrl ? (
                  <img
                    src={previewItem.imageUrl}
                    alt={previewItem.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="text-center p-8">
                    <ImageIcon className="w-12 h-12 text-amber-400/75 mx-auto" />
                    <p className="mt-4 font-display text-xl font-semibold text-white">
                      Screen Slot {previewItem.index}
                    </p>
                    <p className="mt-2 text-sm text-slate-300 max-w-md mx-auto">
                      {previewItem.caption}
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
