import { motion } from 'motion/react';
import {
  BarChart,
  Bell,
  Calendar,
  FileSpreadsheet,
  Fingerprint,
  History,
  Link2,
  Smartphone,
} from 'lucide-react';
import { FUTURE_IMPROVEMENTS } from '../../data/presentationData';
import { KineticHeading, TiltCard } from '../MotionPrimitives';

const FUTURE_ICONS: Record<string, typeof Smartphone> = {
  'mobile-app': Smartphone,
  biometric: Fingerprint,
  analytics: BarChart,
  notifications: Bell,
  calendar: Calendar,
  reporting: FileSpreadsheet,
  'audit-logs': History,
  'external-integrations': Link2,
};

export function FutureSection() {
  return (
    <section
      id="future"
      className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-medium text-amber-300 tracking-wide">
            Future Improvements · Planned Roadmap
          </p>
          <KineticHeading
            as="h2"
            text="Where Smart Work Space can grow next."
            className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
          />
          <p className="mt-3 text-base text-slate-300">
            The capabilities below are documented future enhancements—not current implemented
            features—designed to extend the platform over time.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FUTURE_IMPROVEMENTS.map((item, idx) => {
            const Icon = FUTURE_ICONS[item.id] ?? Smartphone;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
              >
                <TiltCard intensity={7} className="h-full">
                  <article className="h-full rounded-2xl glass-panel glass-panel-hover p-6">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-400/35 flex items-center justify-center text-amber-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <p className="mt-4 text-[11px] font-mono-tabular text-orange-300">
                      Planned Enhancement · 0{idx + 1}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </article>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
