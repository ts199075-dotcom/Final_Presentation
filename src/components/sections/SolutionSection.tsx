import { useState } from 'react';
import { motion } from 'motion/react';
import {
  BarChart3,
  Briefcase,
  CalendarCheck,
  CheckSquare,
  Clock,
  Layers,
  Repeat,
  Users,
  Wallet,
} from 'lucide-react';
import { SOLUTION_MODULES } from '../../data/presentationData';
import { KineticHeading } from '../MotionPrimitives';

const MODULE_ICONS: Record<string, typeof Users> = {
  employees: Users,
  attendance: CalendarCheck,
  overtime: Clock,
  payroll: Wallet,
  projects: Briefcase,
  tasks: CheckSquare,
  teams: Layers,
  sprints: Repeat,
  reports: BarChart3,
};

export function SolutionSection() {
  const [activeId, setActiveId] = useState<string>('attendance');
  const activeModule =
    SOLUTION_MODULES.find((m) => m.id === activeId) ?? SOLUTION_MODULES[0];

  const cx = 320;
  const cy = 240;
  const rx = 225;
  const ry = 175;

  return (
    <section
      id="solution"
      className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] overflow-hidden"
    >
      {/* Subtle obsidian & champagne radial ambience */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.11),transparent_65%)]"
      />

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-xs sm:text-sm font-medium text-amber-300 tracking-wide">
            Our Solution · Connected Ecosystem
          </p>
          <KineticHeading
            as="h2"
            text="From scattered operations to one connected workspace."
            className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white"
          />
          <p className="mt-4 text-base text-slate-300">
            Smart Work Space unifies people, time tracking, payroll, and project delivery around one
            shared platform architecture. Select any module to explore its role.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Interactive Central Hub Diagram */}
          <div className="lg:col-span-8">
            <div className="hidden md:block relative rounded-3xl glass-panel p-4 overflow-hidden">
              <div className="relative w-full aspect-[4/3] max-h-[500px] mx-auto">
                <svg
                  viewBox="0 0 640 480"
                  className="w-full h-full"
                  aria-label="Smart Work Space connected platform diagram"
                >
                  <defs>
                    <radialGradient id="hubGlowChampagne" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="rgba(245,158,11,0.34)" />
                      <stop offset="100%" stopColor="rgba(245,158,11,0)" />
                    </radialGradient>
                  </defs>

                  <circle cx={cx} cy={cy} r="145" fill="url(#hubGlowChampagne)" />

                  <motion.circle
                    cx={cx}
                    cy={cy}
                    r="185"
                    fill="none"
                    stroke="rgba(251,191,36,0.22)"
                    strokeDasharray="6 8"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                    style={{ transformOrigin: `${cx}px ${cy}px` }}
                  />

                  {SOLUTION_MODULES.map((mod, idx) => {
                    const rad = (mod.angle * Math.PI) / 180;
                    const x = cx + rx * Math.cos(rad);
                    const y = cy + ry * Math.sin(rad);
                    const isSelected = mod.id === activeId;
                    const strokeColor =
                      mod.accent === 'copper'
                        ? 'rgba(251,146,60,0.9)'
                        : 'rgba(251,191,36,0.92)';

                    return (
                      <g key={mod.id}>
                        <line
                          x1={cx}
                          y1={cy}
                          x2={x}
                          y2={y}
                          stroke={isSelected ? strokeColor : 'rgba(226,232,240,0.2)'}
                          strokeWidth={isSelected ? 2.5 : 1.2}
                        />
                        <motion.circle
                          r={isSelected ? 4.5 : 2.5}
                          fill={mod.accent === 'copper' ? '#FB923C' : '#FBBF24'}
                          animate={{
                            cx: [cx, x],
                            cy: [cy, y],
                            opacity: isSelected ? [0.2, 1, 0.2] : [0, 0.55, 0],
                          }}
                          transition={{
                            duration: isSelected ? 1.3 : 2.6,
                            delay: idx * 0.2,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                        />
                      </g>
                    );
                  })}
                </svg>

                {/* Central Hub Node */}
                <motion.div
                  animate={{ scale: [1, 1.04, 1] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-36 rounded-full bg-gradient-to-br from-amber-500/25 via-[#110D16] to-orange-500/25 border border-amber-400/55 shadow-[0_0_55px_rgba(245,158,11,0.28)] flex flex-col items-center justify-center text-center p-3 backdrop-blur-xl"
                >
                  <span className="font-display text-sm font-extrabold text-white leading-tight">
                    SMART WORK SPACE
                  </span>
                  <span className="mt-1 text-[11px] text-amber-300">Core Platform</span>
                </motion.div>

                {/* Surrounding Interactive Module Nodes */}
                {SOLUTION_MODULES.map((mod) => {
                  const Icon = MODULE_ICONS[mod.id] ?? Layers;
                  const rad = (mod.angle * Math.PI) / 180;
                  const leftPct = ((cx + rx * Math.cos(rad)) / 640) * 100;
                  const topPct = ((cy + ry * Math.sin(rad)) / 480) * 100;
                  const isSelected = mod.id === activeId;

                  return (
                    <motion.button
                      key={mod.id}
                      type="button"
                      whileHover={{ scale: 1.07 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setActiveId(mod.id)}
                      style={{
                        left: `${leftPct}%`,
                        top: `${topPct}%`,
                      }}
                      className={`-translate-x-1/2 -translate-y-1/2 absolute px-3 py-2 rounded-xl border text-left transition-colors flex items-center gap-2 whitespace-nowrap ${
                        isSelected
                          ? 'bg-gradient-to-r from-amber-400 to-orange-400 text-[#070609] border-amber-200 shadow-[0_0_28px_rgba(245,158,11,0.45)] z-10 font-bold'
                          : 'bg-[#100D16]/95 text-slate-200 border-white/15 hover:border-amber-400/50 hover:text-white'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span className="text-xs font-semibold">{mod.title}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Mobile Compact Module Grid */}
            <div className="md:hidden grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SOLUTION_MODULES.map((mod) => {
                const Icon = MODULE_ICONS[mod.id] ?? Layers;
                const isSelected = mod.id === activeId;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setActiveId(mod.id)}
                    className={`p-3.5 rounded-xl border text-left flex items-center gap-3 transition-colors ${
                      isSelected
                        ? 'bg-amber-500/20 border-amber-400 text-white'
                        : 'glass-panel text-slate-300'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-amber-400 shrink-0" />
                    <span className="text-sm font-medium">{mod.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Module Detail Panel */}
          <div className="lg:col-span-4">
            <motion.div
              key={activeModule.id}
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl glass-panel p-6 sm:p-8"
            >
              <p className="text-xs font-mono-tabular text-amber-300">
                Connected Module · {SOLUTION_MODULES.findIndex((m) => m.id === activeModule.id) + 1} of{' '}
                {SOLUTION_MODULES.length}
              </p>

              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                {activeModule.title}
              </h3>

              <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
                {activeModule.summary}
              </p>

              <div className="mt-6 pt-5 border-t border-white/[0.08]">
                <p className="text-xs text-slate-400">
                  Connected directly to Smart Work Space permissions, reporting, and notifications so
                  teams never re-enter data manually.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
