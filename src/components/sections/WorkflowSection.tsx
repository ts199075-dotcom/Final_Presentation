import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Play, RotateCcw } from 'lucide-react';
import { WORKFLOW_SCENARIOS } from '../../data/presentationData';
import { KineticHeading } from '../MotionPrimitives';

export function WorkflowSection() {
  const [scenarioId, setScenarioId] = useState<string>(WORKFLOW_SCENARIOS[0].id);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const scenario =
    WORKFLOW_SCENARIOS.find((s) => s.id === scenarioId) ?? WORKFLOW_SCENARIOS[0];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => {
        if (prev >= scenario.steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1100);
    return () => window.clearInterval(timer);
  }, [isPlaying, scenario.steps.length]);

  const handleSelectScenario = (id: string) => {
    setScenarioId(id);
    setActiveStep(0);
    setIsPlaying(false);
  };

  const handlePlay = () => {
    setActiveStep(0);
    setIsPlaying(true);
  };

  const progressPct = ((activeStep + 1) / scenario.steps.length) * 100;

  return (
    <section
      id="workflow"
      className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-amber-300 tracking-wide">
              How It Works · Step-by-Step Execution
            </p>
            <KineticHeading
              as="h2"
              text="Clear end-to-end operational workflows."
              className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
            />
            <p className="mt-3 text-base text-slate-300">
              Switch between key scenarios or animate each step to follow how people and approvals
              move through the platform.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={handlePlay}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-xs font-bold text-[#070609] transition-all shadow-[0_8px_24px_rgba(245,158,11,0.28)]"
            >
              <Play className="w-3.5 h-3.5 shrink-0" />
              <span>{isPlaying ? 'Animating Flow...' : 'Animate Workflow'}</span>
            </motion.button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setActiveStep(scenario.steps.length - 1);
              }}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl glass-panel glass-panel-hover text-xs font-medium text-slate-200"
            >
              <RotateCcw className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Reveal Complete Flow</span>
            </button>
          </div>
        </div>

        {/* Scenario Tabs */}
        <div className="mt-10 flex flex-wrap gap-2.5">
          {WORKFLOW_SCENARIOS.map((item) => {
            const active = item.id === scenarioId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectScenario(item.id)}
                className={`relative px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors border overflow-hidden ${
                  active
                    ? 'border-amber-400/60 text-white'
                    : 'glass-panel border-white/[0.08] text-slate-300 hover:text-white'
                }`}
              >
                {active && (
                  <motion.div
                    layoutId="workflow-tab-bg"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 bg-gradient-to-r from-amber-500/25 to-orange-500/20"
                  />
                )}
                <span className="relative z-10">{item.title}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Connected Step Pipeline */}
        <div className="mt-8 rounded-3xl glass-panel p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
            <div>
              <h3 className="font-display text-xl font-bold text-white">{scenario.title}</h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-0.5">{scenario.subtitle}</p>
            </div>
            <span className="text-xs font-mono-tabular text-amber-300">
              Step {activeStep + 1} of {scenario.steps.length}
            </span>
          </div>

          <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden mb-8">
            <motion.div
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="h-full bg-gradient-to-r from-amber-500 to-orange-400 rounded-full"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4 relative">
            {scenario.steps.map((step, idx) => {
              const reached = idx <= activeStep;
              const isCurrent = idx === activeStep;
              return (
                <div key={step.stepNumber} className="relative flex items-stretch">
                  <motion.button
                    type="button"
                    whileHover={{ y: -4 }}
                    animate={
                      isCurrent
                        ? { scale: 1.02, opacity: 1 }
                        : reached
                          ? { scale: 1, opacity: 1 }
                          : { scale: 0.98, opacity: 0.55 }
                    }
                    transition={{ duration: 0.3 }}
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveStep(idx);
                    }}
                    className={`w-full text-left rounded-2xl p-5 border transition-colors flex flex-col justify-between ${
                      isCurrent
                        ? 'bg-amber-500/15 border-amber-400 shadow-[0_0_28px_rgba(245,158,11,0.22)]'
                        : reached
                          ? 'bg-white/[0.04] border-amber-400/35'
                          : 'bg-white/[0.02] border-white/[0.07]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-tabular text-xs font-semibold text-amber-300">
                          Step {step.stepNumber}
                        </span>
                        <span className="text-[11px] text-orange-200">{step.actor}</span>
                      </div>
                      <h4 className="mt-2.5 font-display text-sm sm:text-base font-bold text-white">
                        {step.action}
                      </h4>
                      <p className="mt-2 text-xs text-slate-300 leading-relaxed">{step.detail}</p>
                    </div>
                  </motion.button>

                  {idx < scenario.steps.length - 1 && (
                    <motion.div
                      aria-hidden="true"
                      animate={
                        idx < activeStep ? { x: [0, 4, 0], opacity: 1 } : { opacity: 0.35 }
                      }
                      transition={{ duration: 1.4, repeat: Infinity }}
                      className="hidden xl:flex items-center justify-center -mx-2 z-10 text-amber-400"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
