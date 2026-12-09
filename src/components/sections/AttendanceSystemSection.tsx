import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Clock, Minus, Plus, ShieldAlert, ArrowRightLeft } from 'lucide-react';
import { KineticHeading } from '../MotionPrimitives';

function formatMinutesToTime(totalMinutes: number): string {
  const hours24 = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  const period = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${String(hours12).padStart(2, '0')}:${String(mins).padStart(2, '0')} ${period}`;
}

export function AttendanceSystemSection() {
  const [arrivalMinutes, setArrivalMinutes] = useState<number>(472);

  const [greenCount, setGreenCount] = useState<number>(3);
  const [blueCount, setBlueCount] = useState<number>(2);
  const [blackCount, setBlackCount] = useState<number>(1);

  const cardType: 'green' | 'blue' | 'black' =
    arrivalMinutes < 480 ? 'green' : arrivalMinutes <= 540 ? 'blue' : 'black';

  const cancelledBlueCards = Math.min(greenCount, blueCount);
  const remainingBlueCards = Math.max(0, blueCount - greenCount);
  const unusedGreenCards = Math.max(0, greenCount - blueCount);

  return (
    <section
      id="attendance-system"
      className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-medium text-amber-300 tracking-wide">
            Smart Attendance System · Card Classification Rules
          </p>
          <KineticHeading
            as="h2"
            text="Time-based card classification with 1:1 cancellation logic."
            className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
          />
          <p className="mt-3 text-base text-slate-300">
            Explore how check-in arrival times automatically classify into Green, Blue, or Black
            cards—and test the documented 1:1 cancellation rule interactively.
          </p>
        </div>

        {/* Documented Card Rules Overview */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          <motion.div
            animate={{
              scale: cardType === 'green' ? 1.03 : 0.99,
              y: cardType === 'green' ? -4 : 0,
            }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className={`rounded-2xl p-6 border transition-colors ${
              cardType === 'green'
                ? 'bg-emerald-500/15 border-emerald-400 shadow-[0_0_36px_rgba(16,185,129,0.2)]'
                : 'glass-panel'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-bold text-emerald-300">Green Card</span>
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            </div>
            <p className="mt-3 font-mono-tabular text-sm text-white">Arrival before 8:00 AM</p>
            <p className="mt-2.5 text-xs text-slate-300">
              Rewards early arrival and can cancel Blue Cards using a 1:1 rule.
            </p>
          </motion.div>

          <motion.div
            animate={{
              scale: cardType === 'blue' ? 1.03 : 0.99,
              y: cardType === 'blue' ? -4 : 0,
            }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className={`rounded-2xl p-6 border transition-colors ${
              cardType === 'blue'
                ? 'bg-sky-500/15 border-sky-400 shadow-[0_0_36px_rgba(56,189,248,0.22)]'
                : 'glass-panel'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-bold text-sky-300">Blue Card</span>
              <Clock className="w-5 h-5 text-sky-400 shrink-0" />
            </div>
            <p className="mt-3 font-mono-tabular text-sm text-white">
              Arrival from 8:00 AM until 9:00 AM
            </p>
            <p className="mt-2.5 text-xs text-slate-300">
              Standard morning window; eligible for 1:1 cancellation by earned Green Cards.
            </p>
          </motion.div>

          <motion.div
            animate={{
              scale: cardType === 'black' ? 1.03 : 0.99,
              y: cardType === 'black' ? -4 : 0,
            }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className={`rounded-2xl p-6 border transition-colors ${
              cardType === 'black'
                ? 'bg-zinc-900/90 border-zinc-300 shadow-[0_0_36px_rgba(228,228,231,0.18)]'
                : 'glass-panel'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-bold text-slate-100">Black Card</span>
              <ShieldAlert className="w-5 h-5 text-slate-300 shrink-0" />
            </div>
            <p className="mt-3 font-mono-tabular text-sm text-white">Arrival after 9:00 AM</p>
            <p className="mt-2.5 text-xs text-slate-300">
              Tracked separately. Attendance penalties follow the defined business rules.
            </p>
          </motion.div>
        </div>

        {/* Interactive Simulators Grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 rounded-2xl glass-panel p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                Arrival Time Classifier
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-300">
                Drag the slider or select a check-in time preset to see the resulting card.
              </p>

              <div className="mt-6 flex items-baseline justify-between gap-4">
                <span className="text-xs text-slate-300">Simulated Check-In Time</span>
                <span className="font-mono-tabular text-3xl font-bold text-amber-300">
                  {formatMinutesToTime(arrivalMinutes)}
                </span>
              </div>

              <label htmlFor="arrival-slider" className="sr-only">
                Simulated arrival time
              </label>
              <input
                id="arrival-slider"
                type="range"
                min={420}
                max={630}
                step={1}
                value={arrivalMinutes}
                onChange={(e) => setArrivalMinutes(Number(e.target.value))}
                className="mt-4 w-full accent-amber-400 cursor-pointer"
              />

              <div className="mt-2 flex justify-between text-[11px] font-mono-tabular text-slate-400">
                <span>07:00 AM</span>
                <span>08:00 AM</span>
                <span>09:00 AM</span>
                <span>10:30 AM</span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setArrivalMinutes(465)}
                  className="px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-xs font-mono-tabular text-emerald-200 transition-colors"
                >
                  Test 07:45 AM
                </button>
                <button
                  type="button"
                  onClick={() => setArrivalMinutes(505)}
                  className="px-3 py-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/35 text-xs font-mono-tabular text-sky-200 transition-colors"
                >
                  Test 08:25 AM
                </button>
                <button
                  type="button"
                  onClick={() => setArrivalMinutes(555)}
                  className="px-3 py-1.5 rounded-lg bg-zinc-700/40 hover:bg-zinc-700/60 border border-zinc-500/40 text-xs font-mono-tabular text-slate-200 transition-colors"
                >
                  Test 09:15 AM
                </button>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
              <div>
                <p className="text-xs text-slate-400">Assigned Classification</p>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={cardType}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="mt-0.5 font-display text-lg font-bold text-white"
                  >
                    {cardType === 'green' && 'Green Card Issued'}
                    {cardType === 'blue' && 'Blue Card Issued'}
                    {cardType === 'black' && 'Black Card Issued'}
                  </motion.p>
                </AnimatePresence>
              </div>
              <motion.span
                key={`badge-${cardType}`}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border text-center ${
                  cardType === 'green'
                    ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
                    : cardType === 'blue'
                      ? 'bg-sky-500/20 border-sky-400/50 text-sky-200'
                      : 'bg-zinc-800 border-zinc-400/50 text-slate-100'
                }`}
              >
                {cardType === 'green' && 'Before 8:00 AM'}
                {cardType === 'blue' && '8:00 AM – 9:00 AM'}
                {cardType === 'black' && 'After 9:00 AM'}
              </motion.span>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl glass-panel p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                1:1 Green & Blue Cancellation Rule
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-300">
                Adjust monthly card counts to observe how Green Cards cancel Blue Cards 1:1 while
                Black Cards remain tracked separately.
              </p>

              <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
                <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-2.5 sm:p-3.5 text-center">
                  <p className="text-xs font-semibold text-emerald-300">Green</p>
                  <p className="mt-1 font-mono-tabular text-2xl font-bold text-white">
                    {greenCount}
                  </p>
                  <div className="mt-2.5 flex items-center justify-center gap-2">
                    <button
                      type="button"
                      aria-label="Decrease Green cards"
                      onClick={() => setGreenCount((v) => Math.max(0, v - 1))}
                      className="w-7 h-7 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Increase Green cards"
                      onClick={() => setGreenCount((v) => Math.min(20, v + 1))}
                      className="w-7 h-7 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="rounded-xl bg-sky-500/10 border border-sky-500/30 p-2.5 sm:p-3.5 text-center">
                  <p className="text-xs font-semibold text-sky-300">Blue</p>
                  <p className="mt-1 font-mono-tabular text-2xl font-bold text-white">
                    {blueCount}
                  </p>
                  <div className="mt-2.5 flex items-center justify-center gap-2">
                    <button
                      type="button"
                      aria-label="Decrease Blue cards"
                      onClick={() => setBlueCount((v) => Math.max(0, v - 1))}
                      className="w-7 h-7 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Increase Blue cards"
                      onClick={() => setBlueCount((v) => Math.min(20, v + 1))}
                      className="w-7 h-7 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="rounded-xl bg-zinc-800/70 border border-zinc-500/35 p-2.5 sm:p-3.5 text-center">
                  <p className="text-xs font-semibold text-slate-200">Black</p>
                  <p className="mt-1 font-mono-tabular text-2xl font-bold text-white">
                    {blackCount}
                  </p>
                  <div className="mt-2.5 flex items-center justify-center gap-2">
                    <button
                      type="button"
                      aria-label="Decrease Black cards"
                      onClick={() => setBlackCount((v) => Math.max(0, v - 1))}
                      className="w-7 h-7 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Increase Black cards"
                      onClick={() => setBlackCount((v) => Math.min(20, v + 1))}
                      className="w-7 h-7 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/[0.08] space-y-2.5 text-xs sm:text-sm">
              <div className="flex items-center justify-between text-slate-200 gap-2">
                <span className="flex items-center gap-2">
                  <ArrowRightLeft className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  Blue Cards Cancelled (1:1 Rule)
                </span>
                <span className="font-mono-tabular font-semibold text-amber-300">
                  {cancelledBlueCards}
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-200 gap-2">
                <span>Remaining Active Blue Cards</span>
                <span className="font-mono-tabular font-semibold text-sky-300">
                  {remainingBlueCards}
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-200 gap-2">
                <span>Unused Green Cards</span>
                <span className="font-mono-tabular font-semibold text-emerald-300">
                  {unusedGreenCards}
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-200 gap-2">
                <span>Black Cards (Tracked Separately)</span>
                <span className="font-mono-tabular font-semibold text-white">
                  {blackCount}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
