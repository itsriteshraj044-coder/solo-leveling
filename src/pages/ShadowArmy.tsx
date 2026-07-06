import { motion } from 'framer-motion';
import PageShell from '../components/ui/PageShell';
import PageHeader from '../components/ui/PageHeader';
import SmartImage from '../components/ui/SmartImage';
import PowerBar from '../components/ui/PowerBar';
import shadows from '../data/shadows.json';
import type { Shadow } from '../types';

export default function ShadowArmy() {
  const army = shadows as Shadow[];
  return (
    <PageShell seo={{ title: 'Shadow Army', path: '/shadow-army', description: 'The Shadow Monarch commands an army of extracted soldiers — Igris, Beru, Iron, Bellion and more.' }}>
      <PageHeader
        index="↟"
        kicker="Arise"
        title="The Shadow Army"
        description="Bound by the Shadow Monarch's will, every fallen foe can rise again as a loyal soldier. These are the marshals, knights and beasts that answer the call to arise."
      />

      <div className="mx-auto max-w-[1600px] space-y-8 px-6 pb-28 lg:px-10">
        {army.map((s) => (
          <motion.article
            key={s.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="group relative grid gap-6 overflow-hidden rounded-3xl border border-white/8 bg-panel/30 md:grid-cols-[minmax(0,300px)_1fr]"
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-30 transition-opacity duration-500 group-hover:opacity-60"
              style={{ background: `radial-gradient(circle at 20% 50%, ${s.color}33, transparent 60%)` }}
            />
            <SmartImage
              src={s.image}
              alt={s.name}
              label={s.name}
              color={s.color}
              accent={s.accent}
              wrapperClassName="aspect-[4/5] md:aspect-auto md:h-full"
            />
            <div className="relative flex flex-col justify-center p-6 md:p-10">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border px-3 py-1 font-tech text-[10px] uppercase tracking-widest" style={{ borderColor: `${s.accent}55`, color: s.accent }}>
                  {s.grade}
                </span>
                <span className="text-xs text-frost/40">Extracted from {s.extractedFrom}</span>
              </div>
              <h2 className="mt-3 font-display text-5xl uppercase leading-none text-frost">{s.name}</h2>
              <p className="mt-1 font-tech text-sm" style={{ color: s.accent }}>{s.epithet}</p>
              <p className="mt-4 max-w-2xl text-frost/60">{s.description}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {s.abilities.map((a) => (
                  <span key={a} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-frost/70">
                    {a}
                  </span>
                ))}
              </div>

              <div className="mt-6 max-w-sm">
                <PowerBar label="Combat Power" value={s.power} color={s.color} />
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </PageShell>
  );
}
