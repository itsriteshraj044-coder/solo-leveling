import { cn } from '../../utils/cn';

interface Props {
  items: string[];
  className?: string;
  reverse?: boolean;
}

/** Infinite CSS marquee (duplicated track) — used for kinetic text ribbons. */
export default function Marquee({ items, className, reverse }: Props) {
  const track = [...items, ...items];
  return (
    <div className={cn('mask-fade-x flex overflow-hidden', className)} aria-hidden="true">
      <div
        className={cn('flex shrink-0 items-center gap-8 pr-8', reverse ? 'animate-[marquee-r_28s_linear_infinite]' : 'animate-[marquee_28s_linear_infinite]')}
        style={{
          animationName: reverse ? 'marquee-r' : 'marquee',
        }}
      >
        {track.map((t, i) => (
          <span key={i} className="flex items-center gap-8 font-display text-2xl uppercase tracking-widest text-frost/30">
            {t}
            <span className="text-aura">✦</span>
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }
        @keyframes marquee-r { from { transform: translateX(-50%) } to { transform: translateX(0) } }
      `}</style>
    </div>
  );
}
