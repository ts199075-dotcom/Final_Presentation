import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  FolderKanban,
  Layers,
  Wallet,
} from 'lucide-react';
import { ParticleCanvas } from '../ParticleCanvas';
import { KineticHeading, TiltCard } from '../MotionPrimitives';

interface HeroSectionProps {
  onExplore: () => void;
  onJumpFeatures: () => void;
}

const PREVIEW_MODULES = [
  {
    id: 'attendance',
    label: 'Attendance Engine',
    metric: '07:54 AM آ· Green Card',
    icon: CalendarClock,
  },
  {
    id: 'overtime',
    label: 'Overtime Review',
    metric: 'Approved Hours Synced',
    icon: CheckCircle2,
  },
  {
    id: 'payroll',
    label: 'Payroll Pipeline',
    metric: 'Bonuses & Fines Applied',
    icon: Wallet,
  },
  {
    id: 'sprints',
    label: 'Projects & Sprints',
    metric: 'Tasks Linked to Cycles',
    icon: FolderKanban,
  },
];

export function HeroSection({ onExplore, onJumpFeatures }: HeroSectionProps) {
  const [selectedPreview, setSelectedPreview] = useState('attendance');
  const [backdropError, setBackdropError] = useState(false);
  const containerRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const parallaxLeft = useTransform(scrollYProgress, [0, 1], [28, -28]);
  const parallaxRight = useTransform(scrollYProgress, [0, 1], [-20, 20]);
  const backdropScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14]);

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-screen flex items-center py-24 px-4 sm:px-6 lg:px-8 overflow-hidden border-t border-white/[0.06]"
    >
      {/* Bespoke Obsidian & Champagne Gold 3D Smoked Glass Sculpture Backdrop */}
      {!backdropError && (
        <motion.div
          aria-hidden="true"
          style={{ scale: backdropScale }}
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <img
            src={`${import.meta.env.BASE_URL}src/assets/images/obsidian_gold_sculpture_1796818313521.jpg`}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setBackdropError(true)}
            className="w-full h-full object-cover opacity-40 mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#070609] via-[#070609]/60 to-[#070609]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070609] via-[#070609]/55 to-transparent" />
        </motion.div>
      )}

      <ParticleCanvas />

      <div className="relative max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Cinematic Hero Messaging */}
        <motion.div style={{ y: parallaxLeft }} className="lg:col-span-6">
          <motion.p
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="text-xs sm:text-sm font-medium text-amber-300 tracking-wide"
          >
            Staffly آ· Platform Keynote & Product Vision
          </motion.p>

          <KineticHeading
            as="h2"
            text="STAFFLY â€” SMART WORK SPACE"
            className="mt-4 font-display text-3xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-[1.08]"
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.18 }}
            className="mt-4 font-display text-2xl sm:text-3xl font-semibold text-amber-300"
          >
            Work Smarter. Manage Better.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.28 }}
            className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl"
          >
            One integrated platform to connect people, manage operations, and simplify workplace
            management.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onExplore}
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-[#070609] text-sm font-bold shadow-[0_12px_36px_rgba(245,158,11,0.34)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <span>Explore Project</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onJumpFeatures}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl glass-panel glass-panel-hover text-slate-200 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <Layers className="w-4 h-4 text-amber-400" />
              <span>View Core Modules</span>
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Right: Smoked-Glass Interactive Workspace Visual */}
        <motion.div
          style={{ y: parallaxRight }}
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 relative"
        >
          <TiltCard intensity={6}>
            <div className="relative rounded-2xl glass-panel p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 gap-3">
                <div>
                  <p className="text-sm font-display font-semibold text-white">
                    Unified Operations Overview
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Interactive concept preview آ· Click a module row to inspect flow
                  </p>
                </div>
                <span className="text-xs font-mono-tabular text-amber-300 shrink-0">
                  Workspace Hub
                </span>
              </div>

              <div className="mt-5 space-y-2.5">
                {PREVIEW_MODULES.map((mod, idx) => {
                  const Icon = mod.icon;
                  const active = selectedPreview === mod.id;
                  return (
                    <motion.button
                      key={mod.id}
                      type="button"
                      initial={{ opacity: 0, x: 16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, delay: 0.14 + idx * 0.08 }}
                      whileHover={{ x: 4 }}
                      onClick={() => setSelectedPreview(mod.id)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4 ${
                        active
                          ? 'bg-amber-500/15 border-amber-400/50 text-white shadow-[0_0_24px_rgba(245,158,11,0.16)]'
                          : 'bg-white/[0.025] border-white/[0.06] text-slate-300 hover:bg-white/[0.06]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                            active
                              ? 'bg-amber-400/25 text-amber-300'
                              : 'bg-white/[0.05] text-slate-400'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-sm font-medium truncate">{mod.label}</span>
                      </div>
                      <span className="text-xs font-mono-tabular text-slate-200 pl-12 sm:pl-0 sm:shrink-0">
                        {mod.metric}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              <motion.div
                key={selectedPreview}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="mt-5 pt-4 border-t border-white/[0.08] text-xs text-slate-300"
              >
                {selectedPreview === 'attendance' &&
                  'Evaluates arrival time before 8:00 AM (Green), 8:00â€“9:00 AM (Blue), or after 9:00 AM (Black).'}
                {selectedPreview === 'overtime' &&
                  'Overtime requests route from Employee submission to Manager approval before payroll sync.'}
                {selectedPreview === 'payroll' &&
                  'Combines base salary, bonuses, approved overtime, and documented attendance rules.'}
                {selectedPreview === 'sprints' &&
                  'Connects projects, sprints, deadlines, task files, and team comments in one place.'}
              </motion.div>
            </div>
          </TiltCard>

          {/* Floating Smoked-Glass UI Cards */}
          <motion.div
            animate={{ y: [0, -9, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:block absolute -top-6 -right-4 rounded-xl glass-panel px-4 py-3"
          >
            <p className="text-[11px] text-amber-300 font-medium">Role-Protected Access</p>
            <p className="text-xs text-white font-display font-semibold mt-0.5">
              Employee آ· Leader آ· HR آ· Finance آ· Manager
            </p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 9, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:block absolute -bottom-6 -left-4 rounded-xl glass-panel px-4 py-3"
          >
            <p className="text-[11px] text-orange-300 font-medium">1:1 Card Rule</p>
            <p className="text-xs text-white font-display font-semibold mt-0.5">
              Green Cards Cancel Blue Cards
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

