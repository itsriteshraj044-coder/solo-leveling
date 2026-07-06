import { motion } from 'framer-motion';
import PageShell from '../components/ui/PageShell';
import PageHeader from '../components/ui/PageHeader';
import TiltCard from '../components/ui/TiltCard';
import guilds from '../data/guilds.json';
import type { Guild } from '../types';

export default function Guilds() {
  const list = guilds as Guild[];
  return (
    <PageShell seo={{ title: 'Guilds', path: '/guilds', description: 'The great hunter guilds — Ahjin, Hunters Guild, White Tiger, Scavenger and more.' }}>
      <PageHeader
        index="G"
        kicker="Power in Numbers"
        title="The Guilds"
        description="Hunters band together into guilds to clear the deadliest gates and claim their rewards. From the enigmatic Ahjin Guild to America's mighty Scavengers, these are the powers that shape the world."
      />

      <div className="mx-auto grid max-w-[1600px] gap-6 px-6 pb-28 md:grid-cols-2 lg:px-10">
        {list.map((g, i) => (
          <motion.div
            key={g.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: (i % 2) * 0.06 }}
          >
            <TiltCard glareColor={`${g.accent}30`} max={7} className="h-full">
              <article className="relative h-full overflow-hidden rounded-3xl border border-white/8 bg-panel/30 p-8">
                <div
                  className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-25 blur-3xl"
                  style={{ background: g.color }}
                />
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-tech text-[11px] uppercase tracking-[0.3em]" style={{ color: g.accent }}>
                      {g.epithet}
                    </p>
                    <h2 className="mt-1 font-display text-4xl uppercase leading-none text-frost">{g.name}</h2>
                  </div>
                  <GuildEmblem type={g.emblem} color={g.color} />
                </div>

                <p className="mt-5 text-sm leading-relaxed text-frost/60">{g.description}</p>

                <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/8 pt-6 text-sm">
                  <Info label="Guild Master" value={g.master} />
                  <Info label="Vice Master" value={g.viceMaster} />
                  <Info label="Specialty" value={g.rankFocus} />
                  <Info label="Members" value={g.members} />
                </dl>
              </article>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </PageShell>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-tech text-[10px] uppercase tracking-[0.25em] text-frost/40">{label}</dt>
      <dd className="mt-0.5 text-frost/90">{value}</dd>
    </div>
  );
}

function GuildEmblem({ type, color }: { type: string; color: string }) {
  return (
    <div
      className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border"
      style={{ borderColor: `${color}55`, background: `${color}12` }}
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke={color} strokeWidth="1.6">
        {type === 'shadow' && <path d="M12 2 L15 12 L12 22 L9 12 Z" fill={color} stroke="none" />}
        {type === 'flame' && <path d="M12 2c2 4 5 5 5 9a5 5 0 1 1-10 0c0-2 1-3 2-5 1 2 3 2 3-4z" />}
        {type === 'beast' && <path d="M4 6l4 4-2 6 6-2 6 2-2-6 4-4-6 1-2-4-2 4z" />}
        {type === 'eagle' && <path d="M12 3l9 7-4 1 2 6-7-4-7 4 2-6-4-1z" />}
        {type === 'shield' && <path d="M12 2l8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5z" />}
        {type === 'scythe' && <path d="M20 4c-8 0-14 6-14 14M14 10a4 4 0 1 0-8 8" />}
      </svg>
    </div>
  );
}
