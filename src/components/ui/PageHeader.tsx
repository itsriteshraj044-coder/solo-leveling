import { motion } from 'framer-motion';

interface Props {
  index: string;
  kicker: string;
  title: string;
  description: string;
}

/** Cinematic full-bleed header shared by every inner page. */
export default function PageHeader({ index, kicker, title, description }: Props) {
  return (
    <header className="relative overflow-hidden px-6 pb-16 pt-40 lg:px-10 lg:pt-48">
      <div className="pointer-events-none absolute -top-1/4 left-1/2 h-[60vh] w-[100vw] -translate-x-1/2 rounded-[50%] bg-arcane/15 blur-[130px]" />
      <div className="pointer-events-none absolute right-6 top-32 select-none font-tech text-[22vw] font-bold leading-none text-white/[0.03] lg:text-[16vw]">
        {index}
      </div>

      <div className="relative mx-auto max-w-[1600px]">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 inline-flex items-center gap-3 font-tech text-xs uppercase tracking-[0.4em] text-aura"
        >
          <span className="h-px w-10 bg-aura/60" />
          {kicker}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-section font-display uppercase leading-[0.85] text-frost"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-frost/60 sm:text-lg"
        >
          {description}
        </motion.p>
      </div>
    </header>
  );
}
