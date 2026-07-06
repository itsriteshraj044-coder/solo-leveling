import { motion } from 'framer-motion';
import PageShell from '../components/ui/PageShell';
import PageHeader from '../components/ui/PageHeader';
import PowerBar from '../components/ui/PowerBar';
import TiltCard from '../components/ui/TiltCard';
import SmartImage from '../components/ui/SmartImage';
import monarchs from '../data/monarchs.json';
import type { Monarch } from '../types';

export default function Monarchs() {
  const list = monarchs as Monarch[];
  return (
    <PageShell seo={{ title: 'The Monarchs', path: '/monarchs', description: 'The nine Monarchs wage war on humanity — Antares, Ashborn, Baran, Querehsha and more.' }}>
      <PageHeader
        index="IX"
        kicker="The Rulers' War"
        title="The Nine Monarchs"
        description="Godlike sovereigns of destruction, plague, frost and flame. They command endless legions against humanity — and only the Shadow Monarch stands in their way."
      />

      <div className="mx-auto grid max-w-[1600px] gap-6 px-6 pb-28 sm:grid-cols-2 lg:grid-cols-3 lg:px-10">
        {list.map((m, i) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.06 }}
          >
            <TiltCard glareColor={`${m.accent}30`} max={9} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/8 bg-panel/30">
                <SmartImage
                  src={m.image}
                  alt={m.name}
                  label={m.name}
                  color={m.color}
                  accent={m.accent}
                  wrapperClassName="aspect-[4/3]"
                  className="transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-x-0 top-0 aspect-[4/3] bg-gradient-to-t from-panel via-transparent to-transparent" />
                <div className="relative flex flex-1 flex-col p-6">
                  <p className="font-tech text-[11px] uppercase tracking-[0.3em]" style={{ color: m.accent }}>
                    {m.title}
                  </p>
                  <h2 className="mt-1 font-display text-4xl uppercase leading-none text-frost">{m.name}</h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-frost/60">{m.description}</p>
                  <blockquote className="mt-4 border-l-2 pl-3 text-sm italic text-frost/70" style={{ borderColor: m.color }}>
                    “{m.quote}”
                  </blockquote>
                  <div className="mt-5">
                    <PowerBar label={m.domain} value={m.power} color={m.color} />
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
