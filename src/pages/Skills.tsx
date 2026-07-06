import { motion } from 'framer-motion';
import PageShell from '../components/ui/PageShell';
import PageHeader from '../components/ui/PageHeader';
import skills from '../data/skills.json';
import type { Skill } from '../types';
import { cn } from '../utils/cn';

export default function Skills() {
  const list = skills as Skill[];
  return (
    <PageShell seo={{ title: 'Skills', path: '/skills', description: "The Shadow Monarch's abilities — Arise, Ruler's Authority, Shadow Exchange and more." }}>
      <PageHeader
        index="✦"
        kicker="The System"
        title="Skills & Abilities"
        description="Granted by the System and inherited from the Rulers themselves. From a rogue's stealth to the world-ending authority of a Monarch."
      />

      <div className="mx-auto max-w-[1600px] px-6 pb-28 lg:px-10">
        <div className="grid gap-4 md:grid-cols-2">
          {list.map((s, i) => (
            <motion.article
              key={s.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.05 }}
              className="group relative overflow-hidden rounded-2xl border border-white/8 bg-panel/30 p-6"
            >
              <div
                className="pointer-events-none absolute inset-y-0 left-0 w-1"
                style={{ background: `linear-gradient(${s.color}, transparent)` }}
              />
              <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-40" style={{ background: s.color }} />

              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        'rounded-full px-2.5 py-0.5 font-tech text-[9px] uppercase tracking-widest',
                        s.tier === 'Monarch' ? 'bg-arcane/20 text-arcane' : 'bg-aura/20 text-accent',
                      )}
                    >
                      {s.tier}
                    </span>
                    <span className="font-tech text-[10px] uppercase tracking-widest text-frost/40">{s.type}</span>
                  </div>
                  <h2 className="mt-2 font-display text-3xl uppercase leading-none text-frost">{s.name}</h2>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-frost/60">{s.description}</p>

              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/8 pt-4 text-xs text-frost/60">
                <span><span className="text-frost/40">Effect: </span>{s.effect}</span>
                <span><span className="text-frost/40">Cost: </span>{s.cost}</span>
                <span><span className="text-frost/40">Cooldown: </span>{s.cooldown}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
