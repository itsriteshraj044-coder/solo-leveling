import { motion } from 'framer-motion';
import PageShell from '../components/ui/PageShell';
import PageHeader from '../components/ui/PageHeader';
import RankBadge from '../components/ui/RankBadge';
import PowerBar from '../components/ui/PowerBar';
import hunters from '../data/hunters.json';
import type { Hunter } from '../types';

export default function Hunters() {
  const list = hunters as Hunter[];
  return (
    <PageShell seo={{ title: 'Hunters', path: '/hunters', description: 'The elite and National Level hunters of the world — Thomas Andre, Liu Zhigang, Baek Yoon-ho and more.' }}>
      <PageHeader
        index="H"
        kicker="Ranked by Power"
        title="Elite Hunters"
        description="Across the globe, awakened humans stand between civilization and the monsters of the gates. These are the strongest — from S-rank guild masters to the five National Level hunters."
      />

      <div className="mx-auto max-w-[1600px] px-6 pb-28 lg:px-10">
        <div className="grid gap-4 md:grid-cols-2">
          {list.map((h, i) => (
            <motion.article
              key={h.id}
              initial={{ opacity: 0, x: i % 2 ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="group relative flex gap-5 overflow-hidden rounded-2xl border border-white/8 bg-panel/30 p-6"
            >
              <div
                className="pointer-events-none absolute -left-6 top-1/2 h-24 w-24 -translate-y-1/2 rounded-full opacity-30 blur-2xl transition-opacity group-hover:opacity-60"
                style={{ background: h.color }}
              />
              <div className="relative shrink-0">
                <RankBadge rank={h.rank === 'National Level' ? 'N' : h.rank} className="h-14 min-w-14 text-2xl" />
              </div>
              <div className="relative flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="font-display text-3xl uppercase leading-none text-frost">{h.name}</h2>
                  <span className="shrink-0 text-xs text-frost/40">{h.nationality}</span>
                </div>
                <p className="mt-1 font-tech text-xs uppercase tracking-widest" style={{ color: h.color }}>
                  {h.epithet} · {h.class}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-frost/55">{h.description}</p>
                <div className="mt-4 flex items-center gap-4">
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-frost/60">{h.guild}</span>
                  <div className="flex-1">
                    <PowerBar label="Power" value={h.power} color={h.color} />
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
