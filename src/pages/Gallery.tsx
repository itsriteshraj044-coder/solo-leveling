import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HiX } from 'react-icons/hi';
import PageShell from '../components/ui/PageShell';
import PageHeader from '../components/ui/PageHeader';
import SmartImage from '../components/ui/SmartImage';
import TiltCard from '../components/ui/TiltCard';
import gallery from '../data/gallery.json';
import type { GalleryItem } from '../types';

export default function Gallery() {
  const items = gallery as GalleryItem[];
  const [active, setActive] = useState<GalleryItem | null>(null);

  return (
    <PageShell seo={{ title: 'Gallery', path: '/gallery', description: 'Key art, character renders and cinematic moments from the world of Solo Leveling.' }}>
      <PageHeader
        index="◫"
        kicker="Visuals"
        title="Art Gallery"
        description="A curated wall of key art and cinematic frames. Click any piece to view it in the lightbox."
      />

      <div className="mx-auto max-w-[1600px] px-6 pb-28 lg:px-10">
        <div className="columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-4">
          {items.map((it, i) => (
            <motion.button
              key={it.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.05 }}
              onClick={() => setActive(it)}
              data-cursor="view"
              className="block w-full break-inside-avoid"
            >
              <TiltCard glareColor={`${it.color}30`} max={8}>
                <div className="group relative overflow-hidden rounded-2xl border border-white/8">
                  <SmartImage
                    src={it.src}
                    alt={it.title}
                    label={it.title}
                    color={it.color}
                    wrapperClassName=""
                    style={{ aspectRatio: `${it.w} / ${it.h}` }}
                    className="transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/80 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <p className="font-tech text-[10px] uppercase tracking-widest" style={{ color: it.color }}>{it.category}</p>
                    <p className="font-display text-xl uppercase text-frost">{it.title}</p>
                  </div>
                </div>
              </TiltCard>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[220] grid place-items-center bg-ink/90 p-6 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <button
              onClick={() => setActive(null)}
              aria-label="Close"
              className="absolute right-6 top-6 grid h-12 w-12 place-items-center rounded-full border border-white/20 text-frost hover:border-aura/60 hover:text-accent"
            >
              <HiX size={22} />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10"
            >
              <SmartImage src={active.src} alt={active.title} label={active.title} color={active.color} style={{ aspectRatio: `${active.w} / ${active.h}` }} />
              <div className="flex items-center justify-between bg-panel/60 p-4">
                <p className="font-display text-2xl uppercase text-frost">{active.title}</p>
                <span className="font-tech text-xs uppercase tracking-widest" style={{ color: active.color }}>{active.category}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageShell>
  );
}
