import { useState } from 'react';
import PageShell from '../components/ui/PageShell';
import PageHeader from '../components/ui/PageHeader';
import CharacterCard from '../components/cards/CharacterCard';
import characters from '../data/characters.json';
import type { Character } from '../types';
import { cn } from '../utils/cn';

const roles = ['all', 'protagonist', 'deuteragonist', 'ally', 'mentor'];

export default function Characters() {
  const [filter, setFilter] = useState('all');
  const list = characters as Character[];
  const shown = filter === 'all' ? list : list.filter((c) => c.role === filter);

  return (
    <PageShell seo={{ title: 'Characters', path: '/characters', description: 'Meet the hunters of Solo Leveling — Sung Jin-Woo, Cha Hae-In, Go Gun-Hee and more.' }}>
      <PageHeader
        index="01"
        kicker="The Cast"
        title="Hunters & Heroes"
        description="From the world's weakest E-rank to the sovereign of shadows — meet the hunters who define the world of Solo Leveling."
      />

      <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
        <div className="mb-10 flex flex-wrap gap-2">
          {roles.map((r) => (
            <button
              key={r}
              onClick={() => setFilter(r)}
              data-cursor="hover"
              className={cn(
                'rounded-full border px-5 py-2 text-sm font-medium capitalize transition',
                filter === r
                  ? 'border-aura/60 bg-aura/15 text-accent shadow-aura'
                  : 'border-white/10 bg-white/5 text-frost/60 hover:text-frost',
              )}
            >
              {r}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 pb-28 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {shown.map((c, i) => (
            <CharacterCard key={c.id} character={c} index={i} />
          ))}
        </div>
      </div>
    </PageShell>
  );
}
