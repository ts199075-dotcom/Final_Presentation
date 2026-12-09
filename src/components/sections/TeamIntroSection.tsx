import { motion } from 'motion/react';
import { ArrowDown, User } from 'lucide-react';
import type { TeamMember } from '../../data/presentationData';
import { KineticHeading, TiltCard } from '../MotionPrimitives';

interface TeamIntroSectionProps {
  members: TeamMember[];
  onEnterPresentation: () => void;
}

export function TeamIntroSection({ members, onEnterPresentation }: TeamIntroSectionProps) {
  return (
    <section
      id="team"
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Warm carbon-obsidian studio radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.14),transparent_62%)]"
      />

      <div className="relative max-w-7xl mx-auto w-full">
        {/* Top Keynote Opening */}
        <div className="text-center max-w-3xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="text-xs sm:text-sm font-medium tracking-wide text-amber-300"
          >
            DEPI Graduation Project · Team Introduction
          </motion.p>

          <KineticHeading
            as="h1"
            text="STAFFLY"
            className="mt-4 font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-white via-amber-200 to-orange-300 bg-clip-text text-transparent"
            delay={0.08}
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="mt-2 font-display text-lg sm:text-xl font-bold tracking-[0.22em] text-amber-300"
          >
            SMART WORK SPACE
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24 }}
            className="mt-4 text-lg sm:text-xl text-slate-200 font-medium"
          >
            An Integrated Employee & Workplace Management Platform
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34 }}
            className="mt-3 text-sm text-slate-400 max-w-2xl mx-auto"
          >
            Meet the engineering team behind Staffly (Smart Work Space).
          </motion.p>
        </div>

        {/* 4-Column Smoked-Glass Team Profile Cards */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {members.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 34, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.65,
                delay: 0.14 + index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <TiltCard intensity={9} className="h-full">
                <article className="group relative h-full rounded-2xl glass-panel glass-panel-hover p-6 flex flex-col items-center text-center overflow-hidden">
                  {/* Subtle champagne shimmer on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-amber-200/[0.06] to-transparent"
                  />

                  {/* Circular Portrait with subtle rotating Champagne Gold ring */}
                  <div className="relative w-28 h-28 flex items-center justify-center">
                    <motion.div
                      aria-hidden="true"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                      className="absolute inset-0 rounded-full bg-gradient-to-tr from-amber-400/80 via-transparent to-orange-400/80 p-[2px]"
                    />
                    <div className="relative w-[104px] h-[104px] rounded-full bg-[#0D0A12] overflow-hidden flex flex-col items-center justify-center border border-white/10">
                      {member.photoUrl ? (
                        <img
                          src={member.photoUrl}
                          alt={member.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <User className="w-7 h-7 text-amber-300/85" />
                      )}
                    </div>
                  </div>

                  <p className="mt-4 text-xs font-mono-tabular text-amber-300">
                    {member.slotLabel} · {member.focusArea}
                  </p>

                  <h2 className="mt-2 font-display text-base font-semibold text-white leading-snug">
                    {member.name}
                  </h2>

                  <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                    {member.responsibility}
                  </p>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Cinematic Light-Beam Transition */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.62 }}
          className="mt-14 flex flex-col items-center"
        >
          <motion.div
            animate={{ scaleY: [0.85, 1.15, 0.85], opacity: [0.45, 0.95, 0.45] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-12 bg-gradient-to-b from-transparent via-amber-400 to-orange-400 origin-top"
          />
          <motion.button
            type="button"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={onEnterPresentation}
            className="mt-3 group inline-flex items-center gap-3 px-7 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-[#070609] text-sm font-bold shadow-[0_12px_36px_rgba(245,158,11,0.3)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <span>Launch Staffly Presentation</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="w-4 h-4" />
            </motion.span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
