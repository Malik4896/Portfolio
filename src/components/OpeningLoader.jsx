import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function OpeningLoader({ onComplete }) {
  const [phase, setPhase] = useState(0); // 0: AM + sweep, 1: full name, 2: done

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 850);
    const t2 = setTimeout(() => {
      setPhase(2);
      onComplete();
    }, 1750);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase < 2 && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-midnight text-platinum px-6"
          aria-label="Loading Portfolio"
        >
          {/* Skip Button */}
          <button
            type="button"
            onClick={() => {
              setPhase(2);
              onComplete();
            }}
            className="absolute right-6 top-6 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-silver transition-colors hover:border-electric hover:text-white"
          >
            Skip
          </button>

          {/* Metallic 3D AM Initials with Blue Light Sweep */}
          <div className="relative overflow-hidden px-4 py-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-space text-7xl sm:text-8xl font-bold tracking-tighter bg-gradient-to-b from-white via-silver to-slate-500 bg-clip-text text-transparent select-none drop-shadow-[0_10px_28px_rgba(59,130,246,0.22)]"
            >
              AM
            </motion.div>

            {/* Thin Blue Light Sweep */}
            <div
              className="pointer-events-none absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-electric/60 to-transparent blur-sm animate-light-sweep"
              aria-hidden="true"
            />
          </div>

          {/* Status & Full Name Reveal */}
          <div className="mt-4 h-14 flex flex-col items-center justify-center text-center">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan/80">
              Initializing Portfolio
            </p>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={phase >= 1 ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.35 }}
              className="mt-2 font-space text-lg sm:text-xl font-semibold tracking-wide text-white"
            >
              Abdul Malik B J
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
