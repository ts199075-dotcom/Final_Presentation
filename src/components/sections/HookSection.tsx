import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import { HOOK_PROBLEMS } from '../../data/presentationData';
import { KineticHeading } from '../MotionPrimitives';

interface HookSectionProps {
  onNextSection: () => void;
}

export function HookSection({ onNextSection }: HookSectionProps) {
  const [revealedCount, setRevealedCount] = useState<number>(HOOK_PROBLEMS.length);

  const revealStepByStep = () => setRevealedCount(1);
  const revealNext = () => setRevealedCount((c) => Math.min(HOOK_PROBLEMS.length, c + 1));
  const showAll = () => setRevealedCount(HOOK_PROBLEMS.length);

  const allRevealed = revealedCount >= HOOK_PROBLEMS.length;

  return (
    <section
      id="hook"
      className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.11),transparent_65%)]"
      />

      <div className="relative max-w-5xl mx-auto">
        <div className="text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="text-xs sm:text-sm font-medium text-amber-300 tracking-wide"
          >
            Workplace Organization · Why Staffly Exists
          </motion.p>

          <KineticHeading
            as="h2"
            text="What happens when everything at work is disconnected?"
            className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white max-w-3xl mx-auto"
          />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto"
          >
            Companies rarely slow down from a lack of talent—they lose momentum when employee
            records, management workflows, attendance, and payroll are scattered across disconnected
            tools.
          </motion.p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            {!allRevealed ? (
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={revealNext}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-xs font-bold text-[#070609] shadow-[0_8px_24px_rgba(245,158,11,0.28)] transition-colors"
              >
                <span>
                  Reveal Next Point ({revealedCount}/{HOOK_PROBLEMS.length})
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.button>
            ) : (
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={revealStepByStep}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass-panel glass-panel-hover text-xs font-medium text-slate-200"
              >
                <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
                <span>Step Through One by One</span>
              </motion.button>
            )}

            {!allRevealed && (
              <button
                type="button"
                onClick={showAll}
                className="px-4 py-2.5 rounded-xl glass-panel text-xs font-medium text-slate-300 hover:text-white transition-colors"
              >
                Show All Points
              </button>
            )}
          </div>
        </div>

        {/* Sequential Smoked-Glass Problem Cards */}
        <div className="mt-12 space-y-4">
          <AnimatePresence initial={false}>
            {HOOK_PROBLEMS.slice(0, revealedCount).map((item, idx) => (
              <motion.div
                key={item.index}
                layout
                initial={{ opacity: 0, x: -28, filter: 'blur(5px)' }}
                whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ x: 6, scale: 1.01 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-2xl glass-panel glass-panel-hover p-5 sm:p-6 flex items-start sm:items-center gap-5"
              >
                <span className="font-mono-tabular text-lg sm:text-xl font-bold text-amber-400 shrink-0">
                  {item.index}.
                </span>
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                    {item.text}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">{item.impact}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Dramatic Turnaround Glass Stage */}
        <AnimatePresence>
          {allRevealed && (
            <motion.div
              initial={{ opacity: 0, y: 34, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mt-16 rounded-3xl glass-panel border-amber-400/35 p-8 sm:p-12 text-center relative overflow-hidden"
            >
              <motion.div
                aria-hidden="true"
                animate={{ opacity: [0.25, 0.55, 0.25], scale: [1, 1.08, 1] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-64 rounded-full bg-amber-500/20 blur-3xl"
              />
              <div className="relative">
                <p className="text-lg sm:text-2xl font-medium text-slate-200">
                  What if everything could work together?
                </p>

                <h3 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                  ONE PLATFORM. EVERYTHING CONNECTED.
                </h3>

                <div className="mt-8 flex justify-center">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={onNextSection}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 text-[#070609] hover:from-amber-300 hover:to-orange-300 text-sm font-bold shadow-[0_12px_36px_rgba(245,158,11,0.3)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                  >
                    <Sparkles className="w-4 h-4 text-[#070609]" />
                    <span>See the Problem Comparison</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
