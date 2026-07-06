import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface Props {
  label: string;
  value: number;
  max?: number;
  color?: string;
  className?: string;
}

export default function PowerBar({ label, value, max = 100, color = '#3B82F6', className }: Props) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div className={cn('w-full', className)}>
      <div className="mb-1.5 flex items-center justify-between text-xs">
        <span className="font-tech uppercase tracking-wider text-frost/60">{label}</span>
        <span className="font-tech tabular-nums text-frost/90">{value}</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/8">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, #38BDF8)`, boxShadow: `0 0 12px ${color}` }}
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
