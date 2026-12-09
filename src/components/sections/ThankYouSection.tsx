import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, RotateCcw, Sparkles, User } from 'lucide-react';
import type { TeamMember } from '../../data/presentationData';
import { KineticHeading } from '../MotionPrimitives';

interface ThankYouSectionProps {
  members: TeamMember[];
}

const BURST_PARTICLES = Array.from({ length: 24 }, (_, idx) => {
  const angle = (idx / 24) * Math.PI * 2;
  const distance = 115 + (idx % 4) * 38;
  return {
    id: idx,
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance - 24,
    color: idx % 3 === 0 ? '#F8FAFC' : idx % 2 === 0 ? '#FBBF24' : '#FB923C',
    size: idx % 3 === 0 ? 8 : 5,
  };
});

export function ThankYouSection({ members }: ThankYouSectionProps) {
  const [giftOpened, setGiftOpened] = useState(false);

  return (
    <section
      id="thank-you"
      className="relative py-32 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(245,158,11,0.14),transparent_65%)]"
      />

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-xs sm:text-sm font-medium text-amber-300 tracking-wide">
            Closing & Appreciation
          </p>
          <KineticHeading
            as="h2"
            text="Great Things Are Built Together."
            className="mt-4 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white"
          />
          <p className="mt-4 text-base text-slate-300">
            Presented by the Staffly (Smart Work Space) DEPI graduation team.
          </p>
        </div>

        {/* Team Roster Recap */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
          {members.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.07 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl glass-panel glass-panel-hover p-5 text-center flex flex-col items-center"
            >
              <div className="w-20 h-20 rounded-full bg-[#0D0A12] border border-amber-400/45 overflow-hidden flex items-center justify-center">
                {member.photoUrl ? (
                  <img
                    src={member.photoUrl}
                    alt={member.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <User className="w-6 h-6 text-amber-300/85" />
                )}
              </div>
              <p className="mt-3 font-display text-sm font-semibold text-white">{member.name}</p>
              <p className="mt-1 text-[11px] text-slate-300">{member.focusArea}</p>
            </motion.div>
          ))}
        </div>

        {/* Centered Interactive 3D Gift Box Stage */}
        <div className="mt-20 flex flex-col items-center">
          {!giftOpened && (
            <motion.p
              animate={{ opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 2.2, repeat: Infinity }}
              className="text-xs sm:text-sm font-medium text-amber-300 mb-6 text-center"
            >
              Click the 3D Gift Box to open our special message
            </motion.p>
          )}

          <div className="relative flex flex-col items-center justify-center min-h-[320px] w-full">
            <motion.div
              aria-hidden="true"
              animate={{
                scale: giftOpened ? [1, 1.4, 1.25] : [1, 1.14, 1],
                opacity: giftOpened ? 0.6 : 0.35,
              }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute w-80 h-80 rounded-full bg-gradient-to-tr from-amber-500/35 to-orange-500/30 blur-3xl"
            />

            {/* Particle burst fountain */}
            <AnimatePresence>
              {giftOpened && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  {BURST_PARTICLES.map((p) => (
                    <motion.span
                      key={p.id}
                      initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                      animate={{ x: p.x, y: p.y, scale: [0, 1.4, 0.7], opacity: [1, 1, 0] }}
                      transition={{ duration: 1.5, ease: 'easeOut' }}
                      style={{
                        width: p.size,
                        height: p.size,
                        backgroundColor: p.color,
                      }}
                      className="absolute rounded-full shadow-[0_0_14px_currentColor]"
                    />
                  ))}
                </div>
              )}
            </AnimatePresence>

            {/* 3D Gift Box (Obsidian Copper-Bronze & Champagne Gold Ribbon) */}
            <motion.button
              type="button"
              onClick={() => setGiftOpened((prev) => !prev)}
              aria-label={giftOpened ? 'Close thank you gift box' : 'Open thank you gift box'}
              animate={giftOpened ? { y: 12, scale: 0.88 } : { y: [0, -14, 0] }}
              transition={
                giftOpened
                  ? { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
                  : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
              }
              whileHover={{ scale: giftOpened ? 0.92 : 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="relative perspective-1000 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-2xl p-6 cursor-pointer"
            >
              <motion.div
                animate={
                  giftOpened
                    ? { rotateX: -14, rotateY: 26 }
                    : { rotateX: [-16, -12, -16], rotateY: [22, 34, 22] }
                }
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="relative w-36 h-36 preserve-3d"
              >
                {/* Box Front Face */}
                <div
                  className="absolute inset-0 rounded-lg bg-gradient-to-br from-amber-600 via-orange-800 to-zinc-900 border border-amber-300/45 shadow-2xl flex items-center justify-center"
                  style={{ transform: 'translateZ(72px)' }}
                >
                  <div className="w-6 h-full bg-gradient-to-b from-amber-100 to-amber-300 shadow-inner" />
                </div>

                {/* Box Back Face */}
                <div
                  className="absolute inset-0 rounded-lg bg-zinc-950 border border-amber-400/20"
                  style={{ transform: 'rotateY(180deg) translateZ(72px)' }}
                />

                {/* Box Right Face */}
                <div
                  className="absolute inset-0 rounded-lg bg-gradient-to-br from-orange-900 to-zinc-950 border border-amber-300/35 flex items-center justify-center"
                  style={{ transform: 'rotateY(90deg) translateZ(72px)' }}
                >
                  <div className="w-6 h-full bg-gradient-to-b from-amber-200 to-amber-400" />
                </div>

                {/* Box Left Face */}
                <div
                  className="absolute inset-0 rounded-lg bg-amber-950 border border-amber-400/25"
                  style={{ transform: 'rotateY(-90deg) translateZ(72px)' }}
                />

                {/* Box Bottom Face */}
                <div
                  className="absolute inset-0 rounded-lg bg-zinc-950"
                  style={{ transform: 'rotateX(-90deg) translateZ(72px)' }}
                />

                {/* Inner glowing core */}
                <div
                  className="absolute inset-3 rounded-lg bg-gradient-to-tr from-amber-300 via-white to-orange-300 blur-sm transition-opacity duration-500"
                  style={{
                    transform: 'rotateX(90deg) translateZ(66px)',
                    opacity: giftOpened ? 0.95 : 0.14,
                  }}
                />

                {/* Animated Hinged 3D Lid */}
                <motion.div
                  animate={
                    giftOpened
                      ? { rotateX: 122, y: -58, z: -28, opacity: 0.95 }
                      : { rotateX: 0, y: 0, z: 0, opacity: 1 }
                  }
                  transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute -inset-2 h-10 preserve-3d origin-top"
                  style={{ transformOrigin: 'top center' }}
                >
                  <div
                    className="absolute inset-0 h-40 w-40 -top-16 rounded-lg bg-gradient-to-br from-amber-400 via-orange-600 to-zinc-900 border border-amber-100/40 shadow-xl flex items-center justify-center"
                    style={{ transform: 'rotateX(90deg) translateZ(8px)' }}
                  >
                    <div className="w-7 h-full bg-amber-100/90" />
                    <div className="absolute h-7 w-full bg-amber-100/90" />
                    <Sparkles className="relative z-10 w-6 h-6 text-amber-800 drop-shadow" />
                  </div>
                </motion.div>
              </motion.div>
            </motion.button>

            {/* Luminous Smoked-Glass Thank You Message Reveal */}
            <AnimatePresence>
              {giftOpened && (
                <motion.div
                  initial={{ opacity: 0, y: 30, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.96 }}
                  transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-6 max-w-2xl w-full rounded-3xl glass-panel border-amber-400/45 p-6 sm:p-10 text-center"
                >
                  <motion.div
                    animate={{ scale: [1, 1.12, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-400/45 flex items-center justify-center text-amber-300 mx-auto"
                  >
                    <Heart className="w-6 h-6" />
                  </motion.div>

                  {/* Full English Message Block First */}
                  <p className="mt-5 font-display text-lg sm:text-xl font-bold text-amber-300">
                    Dear Dr. Omnia Abdelhamid,
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl sm:text-4xl font-extrabold text-white">
                    Thank You, Doctor!
                  </h3>

                  <div className="mt-5 space-y-3 text-base sm:text-lg leading-relaxed">
                    <p className="text-slate-100">
                      Thank you so much, Doctor, for all your hard work and dedication with us.
                    </p>
                    <p className="text-slate-200">
                      You were truly one of the very best parts of the initiative — someone of the
                      utmost grace, kindness, and respect.
                    </p>
                    <p className="text-slate-200">
                      We gave you a hard time and tested your patience along the way, but in the
                      end, it truly paid off.
                    </p>
                  </div>

                  <p className="mt-5 font-display text-sm sm:text-base font-semibold text-amber-300">
                    With deepest gratitude,
                    <br />
                    The Staffly (Smart Work Space) Team.
                  </p>

                  {/* Full Arabic Translation Block Underneath */}
                  <div
                    dir="rtl"
                    className="font-arabic mt-7 pt-6 border-t border-white/[0.1] space-y-2.5 text-center"
                  >
                    <p className="text-base sm:text-lg font-bold text-amber-200">
                      عزيزتنا د. أمنية عبدالحميد،
                    </p>
                    <h4 className="text-xl sm:text-2xl font-bold text-amber-300">
                      شكراً لكِ يا دكتور!
                    </h4>
                    <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                      شكراً جداً يا دكتور على تعبك ومجهودك الكبير معنا.
                    </p>
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      حضرتك كنتِ من أحسن الحاجات في المبادرة — شخصية في قمة الذوق والاحترام.
                    </p>
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      تعبناكِ كثيراً وعصبناكِ، لكن في النهاية هذا التعب أثمر وجاب نتيجة جميلة.
                    </p>
                    <p className="pt-2 text-xs sm:text-sm font-semibold text-amber-200/90">
                      مع خالص التقدير والاحترام، فريق مشروع Staffly (Smart Work Space).
                    </p>
                  </div>

                  <div className="mt-7 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setGiftOpened(false)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-medium text-slate-200 transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Replay Gift Reveal</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Quiet Presentation Footer */}
      <footer className="mt-24 pt-8 border-t border-white/[0.07] max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <p className="font-display font-semibold text-slate-300">
          Staffly · Smart Work Space — DEPI Graduation Project Presentation
        </p>
        <p className="text-slate-400">An Integrated Employee & Workplace Management Platform</p>
      </footer>
    </section>
  );
}
