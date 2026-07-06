import { motion } from 'framer-motion';
import PageShell from '../components/ui/PageShell';
import PageHeader from '../components/ui/PageHeader';
import SmartImage from '../components/ui/SmartImage';
import PowerBar from '../components/ui/PowerBar';
import TiltCard from '../components/ui/TiltCard';
import weapons from '../data/weapons.json';
import type { Weapon } from '../types';
import { cn } from '../utils/cn';

const rarityStyle: Record<string, string> = {
  Mythic: 'text-arcane border-arcane/50 bg-arcane/10',
  Legendary: 'text-accent border-accent/50 bg-accent/10',
  Epic: 'text-cyan border-cyan/50 bg-cyan/10',
};

export default function Weapons() {
  const list = weapons as Weapon[];
  return (
    <PageShell seo={{ title: 'Weapons', path: '/weapons', description: "The legendary armory of Solo Leveling — Kasaka's Venom Fang, Demon King's Daggers and more." }}>
      <PageHeader
        index="⚔"
        kicker="The Armory"
        title="Legendary Weapons"
        description="Fangs forged from serpents, daggers wreathed in shadow, lances of white flame. The instruments of the hunt and the war against the Monarchs."
      />

      <div className="mx-auto grid max-w-[1600px] gap-6 px-6 pb-28 sm:grid-cols-2 lg:grid-cols-3 lg:px-10">
        {list.map((w, i) => (
          <motion.div
            key={w.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.05 }}
          >
            <TiltCard glareColor={`${w.color}30`} max={10} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/8 bg-panel/30">
                <div className="relative">
                  <SmartImage
                    src={w.image}
                    alt={w.name}
                    label={w.name}
                    color={w.color}
                    accent={w.color}
                    wrapperClassName="aspect-[4/3]"
                    className="transition-transform duration-700 group-hover:scale-110"
                  />
                  <span
                    className={cn(
                      'absolute right-4 top-4 rounded-full border px-3 py-1 font-tech text-[10px] uppercase tracking-widest',
                      rarityStyle[w.rarity] ?? 'text-frost/70 border-white/20 bg-white/5',
                    )}
                  >
                    {w.rarity}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-tech text-[11px] uppercase tracking-widest text-frost/40">{w.type}</p>
                  <h2 className="mt-1 font-display text-3xl uppercase leading-none text-frost">{w.name}</h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-frost/55">{w.description}</p>
                  <div className="mt-4 rounded-xl border border-white/8 bg-white/5 p-3 text-xs text-frost/70">
                    <span className="font-tech uppercase tracking-widest" style={{ color: w.color }}>Effect · </span>
                    {w.effect}
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-4">
                    <span className="text-xs text-frost/40">Wielder: {w.wielder}</span>
                    {w.attack > 0 && (
                      <div className="w-32">
                        <PowerBar label="ATK" value={w.attack} color={w.color} />
                      </div>
                    )}
                  </div>
                </div>
              </article>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </PageShell>
  );
}
