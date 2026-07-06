import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import PageShell from '../components/ui/PageShell';
import PageHeader from '../components/ui/PageHeader';
import timeline from '../data/timeline.json';
import type { TimelineEvent } from '../types';

export default function Timeline() {
  const list = timeline as TimelineEvent[];
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start center', 'end center'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });

  return (
    <PageShell seo={{ title: 'Timeline', path: '/timeline', description: "The chronology of Solo Leveling — from the first Gate to the Monarchs' War." }}>
      <PageHeader
        index="⟶"
        kicker="Chronology"
        title="The Timeline"
        description="Trace the arc of the story from the day the gates first opened to the final war between shadow and destruction."
      />

      <div ref={ref} className="mx-auto max-w-4xl px-6 pb-32 lg:px-10">
        <div className="relative">
          {/* rail */}
          <div className="absolute left-4 top-0 h-full w-px bg-white/10 md:left-1/2" />
          <motion.div
            className="absolute left-4 top-0 w-px origin-top bg-gradient-to-b from-accent via-aura to-arcane md:left-1/2"
            style={{ height: '100%', scaleY }}
          />

          <div className="space-y-12">
            {list.map((e, i) => (
              <motion.div
                key={e.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6 }}
                className={`relative pl-12 md:w-1/2 md:pl-0 ${i % 2 ? 'md:ml-auto md:pl-12' : 'md:pr-12 md:text-right'}`}
              >
                <span
                  className={`absolute top-1.5 grid h-8 w-8 place-items-center rounded-full border-2 bg-ink left-0 md:left-auto ${i % 2 ? 'md:-left-4' : 'md:-right-4'}`}
                  style={{ borderColor: e.color, boxShadow: `0 0 20px ${e.color}` }}
                >
                  <span className="h-2 w-2 rounded-full" style={{ background: e.color }} />
                </span>
                <div className="rounded-2xl border border-white/8 bg-panel/30 p-6">
                  <p className="font-tech text-xs uppercase tracking-[0.3em]" style={{ color: e.color }}>{e.year}</p>
                  <h2 className="mt-1 font-display text-3xl uppercase leading-none text-frost">{e.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-frost/60">{e.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
