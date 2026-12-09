import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Cpu, Database, Monitor, Shield } from 'lucide-react';
import type { ArchitectureLayer } from '../../data/presentationData';
import { KineticHeading } from '../MotionPrimitives';

const LAYER_ICONS: Record<string, typeof Monitor> = {
  'client-layer': Monitor,
  'api-layer': Cpu,
  'security-layer': Shield,
  'data-layer': Database,
};

interface ArchitectureSectionProps {
  layers: ArchitectureLayer[];
}

export function ArchitectureSection({ layers }: ArchitectureSectionProps) {
  const [selectedLayerId, setSelectedLayerId] = useState<string>(layers[0].id);
  const selectedLayer = layers.find((l) => l.id === selectedLayerId) ?? layers[0];

  return (
    <section
      id="architecture"
      className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-medium text-amber-300 tracking-wide">
            System Architecture · Technology Stack
          </p>
          <KineticHeading
            as="h2"
            text="Layered architecture designed for clear separation of concerns."
            className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
          />
          <p className="mt-3 text-base text-slate-300">
            Select any architectural tier below to inspect its system responsibilities and
            authorization boundaries.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-2.5">
            {layers.map((layer, idx) => {
              const Icon = LAYER_ICONS[layer.id] ?? Cpu;
              const isSelected = layer.id === selectedLayerId;

              return (
                <div key={layer.id} className="flex flex-col items-center">
                  <motion.button
                    type="button"
                    onClick={() => setSelectedLayerId(layer.id)}
                    initial={{ opacity: 0, x: -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    whileHover={{ x: 6 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className={`w-full text-left rounded-2xl p-5 sm:p-6 border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      isSelected
                        ? 'glass-panel border-amber-400 shadow-[0_0_36px_rgba(245,158,11,0.2)]'
                        : 'glass-panel border-white/[0.08] hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-start sm:items-center gap-4">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'bg-amber-400/25 text-amber-300'
                            : 'bg-white/[0.05] text-slate-400'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[11px] font-mono-tabular text-amber-300">
                          Layer 0{idx + 1}
                        </p>
                        <h3 className="font-display text-lg font-bold text-white">
                          {layer.layerName}
                        </h3>
                        <p className="mt-1 text-xs font-mono-tabular text-orange-300/95">
                          {layer.placeholderTech}
                        </p>
                      </div>
                    </div>

                    <span className="text-xs text-slate-300 shrink-0">
                      {isSelected ? 'Inspecting' : 'Click to inspect'}
                    </span>
                  </motion.button>

                  {idx < layers.length - 1 && (
                    <div className="py-1.5 flex flex-col items-center" aria-hidden="true">
                      <motion.div
                        animate={{ y: [0, 4, 0], opacity: [0.35, 1, 0.35] }}
                        transition={{ duration: 1.6, repeat: Infinity, delay: idx * 0.3 }}
                        className="text-amber-400"
                      >
                        <ArrowDown className="w-4 h-4" />
                      </motion.div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-5">
            <motion.div
              key={selectedLayer.id}
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="rounded-3xl glass-panel p-6 sm:p-8"
            >
              <p className="text-xs font-mono-tabular text-amber-300">Selected Architecture Layer</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                {selectedLayer.layerName}
              </h3>

              <div className="mt-4 rounded-xl bg-amber-500/10 border border-amber-400/35 p-4">
                <p className="text-xs font-semibold text-amber-300">Technology Stack</p>
                <p className="mt-1 font-mono-tabular text-sm text-white">
                  {selectedLayer.placeholderTech}
                </p>
                <p className="mt-1.5 text-xs text-slate-300">{selectedLayer.confirmationNote}</p>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
                  Core Layer Responsibilities
                </p>
                <ul className="mt-3 space-y-2.5">
                  {selectedLayer.responsibilities.map((resp, idx) => (
                    <motion.li
                      key={resp.en}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.06 }}
                      className="text-sm text-slate-200 flex items-start gap-2.5"
                    >
                      <span className="text-amber-400 font-bold">·</span>
                      <span>{resp.en}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
