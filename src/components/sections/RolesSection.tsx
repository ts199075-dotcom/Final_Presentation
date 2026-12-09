import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Lock, ShieldCheck, UserCheck } from 'lucide-react';
import { USER_ROLES } from '../../data/presentationData';
import { KineticHeading } from '../MotionPrimitives';

export function RolesSection() {
  const [selectedRoleId, setSelectedRoleId] = useState<string>(USER_ROLES[0].id);
  const role = USER_ROLES.find((r) => r.id === selectedRoleId) ?? USER_ROLES[0];

  return (
    <section
      id="roles"
      className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-amber-300 tracking-wide">
              User Roles & Security · Backend Authorization
            </p>
            <KineticHeading
              as="h2"
              text="Backend authorization tailored to every workplace role."
              className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
            />
            <p className="mt-3 text-base text-slate-300">
              Each role carries distinct permissions enforced on the server to protect sensitive
              attendance logs and payroll calculations.
            </p>
          </div>

          <div className="rounded-xl glass-panel px-4 py-3 flex items-center gap-3 self-start">
            <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
            <span className="text-xs text-slate-100">
              Sensitive Attendance & Payroll Data Protected by Server-Side Authorization
            </span>
          </div>
        </div>

        {/* Interactive Role Selector */}
        <div className="mt-10 flex flex-wrap gap-2.5">
          {USER_ROLES.map((item) => {
            const active = item.id === selectedRoleId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedRoleId(item.id)}
                className={`relative px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors border overflow-hidden ${
                  active
                    ? 'text-[#070609] border-amber-300'
                    : 'glass-panel border-white/[0.08] text-slate-300 hover:text-white'
                }`}
              >
                {active && (
                  <motion.div
                    layoutId="role-selector-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-400"
                  />
                )}
                <span className="relative z-10">{item.title}</span>
              </button>
            );
          })}
        </div>

        {/* Role Permissions Glass Matrix */}
        <AnimatePresence mode="wait">
          <motion.div
            key={role.id}
            initial={{ opacity: 0, y: 16, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.99 }}
            transition={{ duration: 0.28 }}
            className="mt-6 rounded-3xl glass-panel p-6 sm:p-8"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <UserCheck className="w-5 h-5 text-amber-400 shrink-0" />
                  <h3 className="font-display text-2xl font-bold text-white">{role.title}</h3>
                  {role.note && (
                    <span className="text-xs text-orange-300 font-medium">· {role.note}</span>
                  )}
                </div>
                <p className="mt-2.5 text-sm text-slate-200 max-w-2xl">{role.scopeSummary}</p>
              </div>

              <div className="rounded-xl bg-white/[0.03] border border-white/[0.08] px-4 py-3 max-w-sm">
                <p className="text-[11px] font-semibold text-amber-300">
                  Data Protection Boundary
                </p>
                <p className="mt-1 text-xs text-slate-300">{role.sensitiveAccess}</p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {role.permissions.map((perm, idx) => (
                <motion.div
                  key={perm.module}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  whileHover={{ y: -3 }}
                  className={`rounded-xl p-4 border flex items-start gap-3 transition-colors ${
                    perm.authorized
                      ? 'bg-amber-500/[0.08] border-amber-400/30'
                      : 'bg-white/[0.02] border-white/[0.06]'
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                      perm.authorized
                        ? 'bg-amber-400/25 text-amber-300'
                        : 'bg-zinc-800 text-slate-400'
                    }`}
                  >
                    {perm.authorized ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Lock className="w-3.5 h-3.5" />
                    )}
                  </div>
                  <div className="w-full">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-white">{perm.module}</p>
                      <span
                        className={`text-[11px] font-medium ${
                          perm.authorized ? 'text-amber-300' : 'text-slate-400'
                        }`}
                      >
                        {perm.authorized ? '· Authorized' : '· Restricted'}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-300">{perm.access}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
