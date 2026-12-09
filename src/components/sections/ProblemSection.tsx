import { useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  CheckCircle2,
  FileSpreadsheet,
  Layers,
  MessageSquareOff,
  Workflow,
} from 'lucide-react';
import { KineticHeading } from '../MotionPrimitives';

const COMPARISON_ROWS = [
  {
    area: 'Attendance & Leaves',
    disconnected: 'Spreadsheets, manual logs, and inconsistent lateness checks.',
    integrated: 'Instant check-in classification with automated Green, Blue & Black cards.',
  },
  {
    area: 'Overtime & Payroll',
    disconnected: 'Duplicate data entry between HR sheets and Finance calculations.',
    integrated: 'Approved overtime, bonuses, and attendance fines flow straight to payroll.',
  },
  {
    area: 'Projects & Tasks',
    disconnected: 'Deadlines buried in chat messages with scattered file attachments.',
    integrated: 'Teams, sprints, task assignments, comments, and files unified in one view.',
  },
  {
    area: 'Management Visibility',
    disconnected: 'Delayed reporting and poor clarity across departments.',
    integrated: 'Live attendance, overtime, payroll, and sprint progress reports.',
  },
];

export function ProblemSection() {
  const [focusSide, setFocusSide] = useState<'both' | 'disconnected' | 'integrated'>('both');

  return (
    <section
      id="problem"
      className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-amber-300 tracking-wide">
              The Problem · Operational Fragmentation
            </p>
            <KineticHeading
              as="h2"
              text="Disconnected processes slow down the entire workplace."
              className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
            />
            <p className="mt-3 text-base text-slate-300">
              Managing attendance, overtime, payroll, projects, and tasks across separate tools
              creates confusion, duplicate work, and poor visibility.
            </p>
          </div>

          <div className="inline-flex items-center gap-1 p-1 rounded-xl glass-panel self-start">
            <button
              type="button"
              onClick={() => setFocusSide('both')}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                focusSide === 'both'
                  ? 'bg-amber-400 text-[#070609] font-bold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Side by Side
            </button>
            <button
              type="button"
              onClick={() => setFocusSide('disconnected')}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                focusSide === 'disconnected'
                  ? 'bg-rose-500/25 text-rose-200 border border-rose-400/40'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Disconnected
            </button>
            <button
              type="button"
              onClick={() => setFocusSide('integrated')}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                focusSide === 'integrated'
                  ? 'bg-amber-500/20 text-amber-200 border border-amber-400/45'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Integrated
            </button>
          </div>
        </div>

        {/* Two Smoked-Glass Comparison Panels */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            animate={{
              opacity: focusSide === 'integrated' ? 0.35 : 1,
              scale: focusSide === 'disconnected' ? 1.01 : 1,
            }}
            transition={{ duration: 0.55 }}
            className="rounded-2xl glass-panel border-rose-500/25 p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400 shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Disconnected Workplace
                  </h3>
                  <p className="text-xs text-slate-400">Fragmented tools & manual handoffs</p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-center">
                {[
                  { label: 'Attendance Sheets', icon: FileSpreadsheet },
                  { label: 'Scattered Chats', icon: MessageSquareOff },
                  { label: 'Manual Payroll', icon: Layers },
                ].map((silo, i) => {
                  const Icon = silo.icon;
                  return (
                    <motion.div
                      key={silo.label}
                      animate={{ y: [0, i % 2 === 0 ? -4 : 4, 0] }}
                      transition={{ duration: 3.5 + i * 0.5, repeat: Infinity, ease: 'easeInOut' }}
                      className="rounded-xl bg-white/[0.03] border border-dashed border-rose-400/35 p-3"
                    >
                      <Icon className="w-5 h-5 text-rose-400 mx-auto" />
                      <p className="mt-1.5 text-xs font-medium text-slate-200">{silo.label}</p>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-6 space-y-3">
                {COMPARISON_ROWS.map((row) => (
                  <div
                    key={row.area}
                    className="rounded-xl bg-white/[0.025] border border-white/[0.06] p-3.5"
                  >
                    <p className="text-xs font-semibold text-rose-300">{row.area}</p>
                    <p className="mt-1 text-sm text-slate-300">{row.disconnected}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            animate={{
              opacity: focusSide === 'disconnected' ? 0.35 : 1,
              scale: focusSide === 'integrated' ? 1.01 : 1,
            }}
            transition={{ duration: 0.55 }}
            className="rounded-2xl glass-panel border-amber-400/35 p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300 shrink-0">
                  <Workflow className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Organized Integrated Workplace
                  </h3>
                  <p className="text-xs text-amber-300/90">Single connected source of truth</p>
                </div>
              </div>

              <div className="mt-6 rounded-xl bg-amber-500/10 border border-amber-400/30 p-3.5 flex items-center justify-between gap-2 text-xs font-medium text-amber-100 overflow-x-auto">
                <span className="whitespace-nowrap">Attendance</span>
                <motion.span
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                  className="text-amber-400"
                >
                  →
                </motion.span>
                <span className="whitespace-nowrap">Overtime</span>
                <motion.span
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 1.4, delay: 0.25, repeat: Infinity }}
                  className="text-amber-400"
                >
                  →
                </motion.span>
                <span className="whitespace-nowrap">Payroll</span>
                <motion.span
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 1.4, delay: 0.5, repeat: Infinity }}
                  className="text-amber-400"
                >
                  →
                </motion.span>
                <span className="whitespace-nowrap">Projects & Sprints</span>
              </div>

              <div className="mt-6 space-y-3">
                {COMPARISON_ROWS.map((row) => (
                  <motion.div
                    key={row.area}
                    whileHover={{ x: 4 }}
                    className="rounded-xl bg-white/[0.03] border border-amber-400/25 p-3.5 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold text-amber-300">{row.area}</p>
                      <p className="mt-1 text-sm text-slate-200">{row.integrated}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
