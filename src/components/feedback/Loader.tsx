import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAppStore } from '../../store/useAppStore';

const TIPS = [
  'The System is calibrating your stats…',
  'Extracting shadows from the fallen…',
  'Opening the Gate…',
  'Arise. The army is assembling…',
  'Only I level up.',
  'Detecting mana signature…',
];

export default function Loader() {
  const { loaded, setLoaded, loadProgress, setLoadProgress } = useAppStore();
  const [tip, setTip] = useState(0);

  useEffect(() => {
    const tipTimer = setInterval(() => setTip((t) => (t + 1) % TIPS.length), 1400);

    let raf = 0;
    const start = performance.now();
    const DURATION = 2200;
    const tick = (now: number) => {
      const elapsed = now - start;
      const eased = Math.min(1, elapsed / DURATION);
      // ease-out curve toward 100
      const pct = Math.round((1 - Math.pow(1 - eased, 3)) * 100);
      setLoadProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setLoaded(true), 500);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      clearInterval(tipTimer);
      cancelAnimationFrame(raf);
    };
  }, [setLoaded, setLoadProgress]);

  return (
    <AnimatePresence>
      {!loaded && (
        <motion.div
          className="fixed inset-0 z-[300] flex flex-col items-center justify-center bg-ink noise"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
          aria-live="polite"
          aria-busy="true"
        >
          {/* pulsing shadow portal */}
          <motion.div
            className="relative mb-10 h-40 w-40"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
          >
            <div className="absolute inset-0 rounded-full bg-arcane/20 blur-2xl animate-aura-pulse" />
            <svg viewBox="0 0 160 160" className="relative h-full w-full">
              <defs>
                <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#7C3AED" />
                </linearGradient>
              </defs>
              <circle cx="80" cy="80" r="66" fill="none" stroke="rgba(148,163,184,0.15)" strokeWidth="2" />
              <motion.circle
                cx="80"
                cy="80"
                r="66"
                fill="none"
                stroke="url(#lg)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="415"
                strokeDashoffset={415 - (415 * loadProgress) / 100}
                transform="rotate(-90 80 80)"
              />
              <motion.path
                d="M80 26 L96 80 L80 134 L64 80 Z"
                fill="url(#lg)"
                animate={{ opacity: [0.5, 1, 0.5], scale: [0.96, 1.04, 0.96] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transformOrigin: '80px 80px' }}
              />
            </svg>
          </motion.div>

          <div className="font-tech text-5xl font-bold tabular-nums text-frost md:text-6xl">
            {loadProgress}
            <span className="text-aura">%</span>
          </div>

          <div className="mt-3 font-display text-2xl tracking-[0.35em] text-frost/80">SOLO LEVELING</div>

          <div className="mt-6 h-5 overflow-hidden text-sm text-frost/50">
            <AnimatePresence mode="wait">
              <motion.p
                key={tip}
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -12, opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                {TIPS[tip]}
              </motion.p>
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
