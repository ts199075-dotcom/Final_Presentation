import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BellRing,
  CalendarClock,
  CheckCircle2,
  Clock,
  FileText,
  FolderKanban,
  ListChecks,
  Repeat,
  Wallet,
} from 'lucide-react';
import { CORE_FEATURES } from '../../data/presentationData';
import { KineticHeading } from '../MotionPrimitives';

const FEATURE_ICONS: Record<string, typeof CalendarClock> = {
  attendance: CalendarClock,
  overtime: Clock,
  payroll: Wallet,
  projects: FolderKanban,
  tasks: ListChecks,
  'teams-sprints': Repeat,
  reports: BellRing,
};

function FeatureVisualDiagram({ featureId }: { featureId: string }) {
  if (featureId === 'attendance') {
    return (
      <div className="space-y-3">
        <p className="text-xs text-slate-300 font-medium">Daily Classification Preview</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            {
              name: 'Green Card',
              window: '< 08:00 AM',
              cls: 'bg-emerald-500/10 border-emerald-400/40 text-emerald-300',
            },
            {
              name: 'Blue Card',
              window: '08:00 – 09:00 AM',
              cls: 'bg-sky-500/12 border-sky-400/40 text-sky-300',
            },
            {
              name: 'Black Card',
              window: '> 09:00 AM',
              cls: 'bg-zinc-900/90 border-zinc-500/45 text-zinc-200',
            },
          ].map((card, i) => (
            <motion.div
              key={card.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className={`rounded-xl border p-3.5 ${card.cls}`}
            >
              <p className="text-xs font-semibold">{card.name}</p>
              <p className="mt-1.5 font-mono-tabular text-sm text-white">{card.window}</p>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  if (featureId === 'overtime') {
    return (
      <div className="space-y-3">
        <p className="text-xs text-slate-300 font-medium">Overtime Approval Flow</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center">
          {[
            {
              step: 'Step 1',
              label: 'Submit Request',
              style: 'bg-white/[0.04] border-white/10 text-slate-400',
            },
            {
              step: 'Step 2',
              label: 'Approve / Reject',
              style: 'bg-orange-500/15 border-orange-400/40 text-orange-300',
            },
            {
              step: 'Step 3',
              label: 'Payroll Sync',
              style: 'bg-amber-500/15 border-amber-400/45 text-amber-300',
            },
          ].map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className={`rounded-xl border p-3 ${item.style}`}
            >
              <p className="text-xs">{item.step}</p>
              <p className="mt-1 text-xs font-semibold text-white">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  if (featureId === 'payroll') {
    return (
      <div className="space-y-3">
        <p className="text-xs text-slate-300 font-medium">Salary Composition Model</p>
        <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="px-2.5 py-1.5 rounded-lg bg-white/[0.06] text-white font-medium">
            Base Salary
          </span>
          <span className="text-amber-400 font-bold">+</span>
          <span className="px-2.5 py-1.5 rounded-lg bg-amber-500/15 text-amber-200 font-medium">
            Bonuses & Approved Overtime
          </span>
          <span className="text-rose-400 font-bold">−</span>
          <span className="px-2.5 py-1.5 rounded-lg bg-rose-500/15 text-rose-200 font-medium">
            Deductions & Fines
          </span>
          <span className="text-slate-400 font-bold">=</span>
          <span className="px-2.5 py-1.5 rounded-lg bg-orange-500/20 text-amber-100 font-semibold border border-amber-400/35">
            Approved Payroll
          </span>
        </div>
      </div>
    );
  }

  if (featureId === 'projects' || featureId === 'teams-sprints') {
    return (
      <div className="space-y-3">
        <p className="text-xs text-slate-300 font-medium">Project & Sprint Structure</p>
        <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-200 font-medium">Active Work Cycle</span>
            <span className="text-amber-300 font-mono-tabular">Sprint Alignment</span>
          </div>
          <div className="h-2.5 rounded-full bg-white/[0.06] overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '78%' }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="h-full bg-gradient-to-r from-amber-500 to-orange-400 rounded-full"
            />
          </div>
          <p className="text-xs text-slate-300">
            Tasks connect directly to sprint goals and monitored project deadlines.
          </p>
        </div>
      </div>
    );
  }

  if (featureId === 'tasks') {
    return (
      <div className="space-y-3">
        <p className="text-xs text-slate-300 font-medium">Task Collaboration Elements</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {[
            { title: 'Assignments', sub: 'Owner & due date' },
            { title: 'Comments', sub: 'Threaded updates' },
            { title: 'Files', sub: 'Uploaded assets' },
          ].map((box, i) => (
            <motion.div
              key={box.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="rounded-xl bg-white/[0.03] border border-white/10 p-3"
            >
              <p className="text-xs font-semibold text-white">{box.title}</p>
              <p className="mt-1 text-[11px] text-slate-400">{box.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-xs text-slate-300 font-medium">Consolidated Reporting & Alerts</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3 flex items-center gap-2.5">
          <FileText className="w-4 h-4 text-amber-400 shrink-0" />
          <span className="text-xs text-slate-200">Attendance & Overtime Reports</span>
        </div>
        <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3 flex items-center gap-2.5">
          <BellRing className="w-4 h-4 text-orange-400 shrink-0" />
          <span className="text-xs text-slate-200">Workflow Notifications</span>
        </div>
      </div>
    </div>
  );
}

export function FeaturesSection() {
  const [selectedId, setSelectedId] = useState<string>(CORE_FEATURES[0].id);
  const selected = CORE_FEATURES.find((f) => f.id === selectedId) ?? CORE_FEATURES[0];
  const SelectedIcon = FEATURE_ICONS[selected.id] ?? CalendarClock;

  return (
    <section
      id="features"
      className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-medium text-amber-300 tracking-wide">
            Core Features · Platform Capabilities
          </p>
          <KineticHeading
            as="h2"
            text="Seven integrated modules built for daily operations."
            className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
          />
          <p className="mt-3 text-base text-slate-300">
            Select any feature module below to inspect its capabilities and workflow structure.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Interactive Feature Selector List with spring layoutId */}
          <div className="lg:col-span-5 space-y-2.5">
            {CORE_FEATURES.map((feat) => {
              const Icon = FEATURE_ICONS[feat.id] ?? CalendarClock;
              const isActive = feat.id === selectedId;
              return (
                <motion.button
                  key={feat.id}
                  type="button"
                  whileHover={{ x: 4 }}
                  onClick={() => setSelectedId(feat.id)}
                  className={`relative w-full text-left p-4 rounded-xl border transition-colors flex items-center justify-between gap-4 overflow-hidden ${
                    isActive
                      ? 'border-amber-400/55 text-white'
                      : 'glass-panel border-white/[0.07] text-slate-300 hover:border-white/20'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-feature-bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-orange-500/15"
                    />
                  )}
                  <div className="relative z-10 flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                        isActive
                          ? 'bg-amber-400/25 text-amber-300'
                          : 'bg-white/[0.05] text-slate-400'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono-tabular text-slate-400">
                        Module {feat.index}
                      </p>
                      <p className="font-display text-sm sm:text-base font-semibold truncate">
                        {feat.title}
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right: Active Feature Smoked-Glass Spotlight */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-3xl glass-panel p-6 sm:p-10"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500/25 to-orange-500/20 border border-amber-400/45 flex items-center justify-center text-amber-300 shrink-0">
                    <SelectedIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-mono-tabular text-amber-300">
                      Feature {selected.index}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                      {selected.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-5 text-base sm:text-lg text-slate-100 font-medium">
                  {selected.headline}
                </p>

                <ul className="mt-6 space-y-3">
                  {selected.bullets.map((bullet, idx) => (
                    <motion.li
                      key={bullet.en}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="flex items-start gap-3 text-sm sm:text-base text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                      <span>{bullet.en}</span>
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-8 pt-6 border-t border-white/[0.08]">
                  <FeatureVisualDiagram featureId={selected.id} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
