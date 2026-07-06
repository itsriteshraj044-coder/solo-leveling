import { cn } from '../../utils/cn';

const rankColor: Record<string, string> = {
  S: 'from-arcane to-aura text-frost',
  A: 'from-aura to-cyan text-frost',
  B: 'from-cyan to-shadow text-frost',
  C: 'from-shadow to-panel text-frost',
  D: 'from-panel to-panel text-frost/80',
  E: 'from-panel to-panel text-frost/60',
};

export default function RankBadge({ rank, className }: { rank: string; className?: string }) {
  const key = rank.length === 1 ? rank : 'S';
  return (
    <span
      className={cn(
        'inline-grid h-9 min-w-9 place-items-center rounded-lg bg-gradient-to-br px-2 font-display text-lg leading-none tracking-wider shadow-aura',
        rankColor[key] ?? 'from-aura to-arcane text-frost',
        className,
      )}
      aria-label={`Rank ${rank}`}
    >
      {rank}
    </span>
  );
}
