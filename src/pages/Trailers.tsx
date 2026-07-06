import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HiPlay, HiX } from 'react-icons/hi';
import PageShell from '../components/ui/PageShell';
import PageHeader from '../components/ui/PageHeader';
import SmartImage from '../components/ui/SmartImage';
import trailers from '../data/trailers.json';
import type { Trailer } from '../types';

export default function Trailers() {
  const list = trailers as Trailer[];
  const featured = list.find((t) => t.featured) ?? list[0];
  const rest = list.filter((t) => t.id !== featured.id);
  const [active, setActive] = useState<Trailer | null>(null);

  return (
    <PageShell seo={{ title: 'Trailers', path: '/trailers', description: 'Official trailers and promotional videos for the Solo Leveling anime.' }}>
      <PageHeader
        index="◎"
        kicker="Motion"
        title="Trailers & Videos"
        description="Teasers, main trailers and character spotlights. Videos are embedded from YouTube — swap the IDs in data/trailers.json for your own picks."
      />

      <div className="mx-auto max-w-[1600px] px-6 pb-28 lg:px-10">
        {/* featured player */}
        <button
          onClick={() => setActive(featured)}
          data-cursor="view"
          className="group relative block w-full overflow-hidden rounded-3xl border border-white/10"
        >
          <SmartImage src={featured.poster} alt={featured.title} label={featured.title} wrapperClassName="aspect-video" className="transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
          <div className="absolute inset-0 grid place-items-center">
            <motion.span
              className="grid h-20 w-20 place-items-center rounded-full border border-white/40 bg-ink/30 text-frost backdrop-blur-md"
              whileHover={{ scale: 1.1 }}
            >
              <HiPlay size={34} />
            </motion.span>
          </div>
          <div className="absolute bottom-0 left-0 p-8 text-left">
            <span className="rounded-full bg-aura/20 px-3 py-1 font-tech text-[10px] uppercase tracking-widest text-accent">Featured</span>
            <h2 className="mt-3 font-display text-4xl uppercase leading-none text-frost sm:text-5xl">{featured.title}</h2>
            <p className="mt-2 max-w-lg text-sm text-frost/60">{featured.description}</p>
          </div>
        </button>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((t, i) => (
            <motion.button
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setActive(t)}
              data-cursor="view"
              className="group overflow-hidden rounded-2xl border border-white/8 bg-panel/30 text-left"
            >
              <div className="relative">
                <SmartImage src={t.poster} alt={t.title} label={t.title} wrapperClassName="aspect-video" className="transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 grid place-items-center bg-ink/30 opacity-0 transition-opacity group-hover:opacity-100">
                  <HiPlay size={30} className="text-frost" />
                </div>
                <span className="absolute bottom-2 right-2 rounded bg-ink/80 px-2 py-0.5 text-xs text-frost/80">{t.duration}</span>
              </div>
              <div className="p-4">
                <h3 className="font-display text-xl uppercase leading-none text-frost">{t.title}</h3>
                <p className="mt-2 line-clamp-2 text-xs text-frost/50">{t.description}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[220] grid place-items-center bg-ink/95 p-6 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <button onClick={() => setActive(null)} aria-label="Close" className="absolute right-6 top-6 grid h-12 w-12 place-items-center rounded-full border border-white/20 text-frost hover:border-aura/60 hover:text-accent">
              <HiX size={22} />
            </button>
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="aspect-video w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-black"
            >
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${active.youtubeId}?autoplay=1&rel=0`}
                title={active.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageShell>
  );
}
