import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiPlay } from 'react-icons/hi';
import PageShell from '../components/ui/PageShell';
import PageHeader from '../components/ui/PageHeader';
import SmartImage from '../components/ui/SmartImage';
import episodesData from '../data/episodes.json';
import type { Season } from '../types';
import { cn } from '../utils/cn';

export default function Episodes() {
  const seasons = episodesData.seasons as Season[];
  const [active, setActive] = useState(seasons[0].id);
  const current = seasons.find((s) => s.id === active) ?? seasons[0];

  return (
    <PageShell seo={{ title: 'Episodes', path: '/episodes', description: 'Episode guide for the Solo Leveling anime, season by season.' }}>
      <PageHeader
        index="▶"
        kicker="Watch"
        title="Episode Guide"
        description="A season-by-season guide to Sung Jin-Woo's rise. Synopses are spoiler-light — support the official release on licensed streaming platforms."
      />

      <div className="mx-auto max-w-[1600px] px-6 pb-28 lg:px-10">
        <div className="mb-10 flex flex-wrap gap-2">
          {seasons.map((s) => (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              data-cursor="hover"
              className={cn(
                'rounded-full border px-5 py-2 text-sm font-medium transition',
                active === s.id
                  ? 'border-aura/60 bg-aura/15 text-accent shadow-aura'
                  : 'border-white/10 bg-white/5 text-frost/60 hover:text-frost',
              )}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {current.episodes.map((ep, i) => (
            <motion.article
              key={ep.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="group overflow-hidden rounded-2xl border border-white/8 bg-panel/30"
            >
              <div className="relative">
                <SmartImage src={ep.thumb} alt={ep.title} label={`EP ${ep.no}`} wrapperClassName="aspect-video" className="transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 grid place-items-center bg-ink/40 opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="grid h-14 w-14 place-items-center rounded-full border border-white/40 bg-ink/40 text-frost backdrop-blur">
                    <HiPlay size={24} />
                  </span>
                </div>
                <span className="absolute left-3 top-3 rounded-md bg-ink/70 px-2 py-1 font-tech text-xs text-accent backdrop-blur">
                  EP {ep.no}
                </span>
                <span className="absolute right-3 top-3 rounded-md bg-ink/70 px-2 py-1 text-xs text-frost/70 backdrop-blur">
                  {ep.runtime}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-2xl uppercase leading-none text-frost">{ep.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-frost/55">{ep.synopsis}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
