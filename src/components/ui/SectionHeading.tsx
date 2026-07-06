import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface Props {
  kicker?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export default function SectionHeading({ kicker, title, description, align = 'left', className }: Props) {
  return (
    <div
      className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}
    >
      {kicker && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-3 inline-flex items-center gap-2 font-tech text-xs uppercase tracking-[0.4em] text-aura"
        >
          <span className="h-px w-8 bg-aura/60" />
          {kicker}
        </motion.p>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="text-section font-display uppercase leading-none text-frost"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className={cn('mt-5 text-base leading-relaxed text-frost/60 sm:text-lg', align === 'center' && 'mx-auto')}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
