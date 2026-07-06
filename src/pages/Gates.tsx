import { motion } from 'framer-motion';
import PageShell from '../components/ui/PageShell';
import PageHeader from '../components/ui/PageHeader';
import PowerBar from '../components/ui/PowerBar';
import gates from '../data/gates.json';
import type { Gate } from '../types';

export default function Gates() {
  const list = gates as Gate[];
  return (
    <PageShell seo={{ title: 'Gates & Dungeons', path: '/gates', description: 'From E-rank to the mysterious Double Dungeon — the gates that connect our world to the dungeons.' }}>
      <PageHeader
        index="◈"
        kicker="Portals to the Dungeon"
        title="Gates & Dungeons"
        description="Ten years ago they tore open the sky. Ranked by the horrors within, gates range from harmless E-rank hunts to catastrophic S-rank crises — and stranger anomalies still."
      />

      <div className="mx-auto max-w-[1600px] px-6 pb-28 lg:px-10">
        <div className="relative space-y-4">
          {list.map((g, i) => (
            <motion.article
              key={g.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
              className="group relative grid items-center gap-5 overflow-hidden rounded-2xl border border-white/8 bg-panel/30 p-6 md:grid-cols-[80px_1fr_240px]"
            >
              <div className="flex items-center justify-center">
                <span
                  className="grid h-16 w-16 place-items-center rounded-2xl font-display text-3xl text-frost"
                  style={{ background: `${g.color}22`, border: `1px solid ${g.color}55`, boxShadow: `0 0 30px -8px ${g.color}` }}
                >
                  {g.rank}
                </span>
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-display text-2xl uppercase leading-none text-frost">{g.name}</h2>
                  <span className="rounded-full border px-3 py-0.5 text-[10px] uppercase tracking-widest" style={{ borderColor: `${g.color}55`, color: g.color }}>
                    {g.threat}
                  </span>
                </div>
                <p className="mt-2 text-sm text-frost/55">{g.description}</p>
                <p className="mt-1 text-xs text-frost/40">Boss: {g.boss}</p>
              </div>
              <div>
                <PowerBar label="Clear Rate" value={g.clearRate} color={g.color} />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
