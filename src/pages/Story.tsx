import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import PageShell from '../components/ui/PageShell';
import PageHeader from '../components/ui/PageHeader';
import BackgroundVideo from '../components/ui/BackgroundVideo';
import SmartImage from '../components/ui/SmartImage';
import story from '../data/story.json';
import type { Chapter } from '../types';

export default function Story() {
  return (
    <PageShell seo={{ title: 'Story', path: '/story', description: story.intro.body }}>
      <div className="relative">
        {/* moving portal ambience behind the intro */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[80vh] mask-fade-b">
          <BackgroundVideo poster="/backgrounds/portal.jpg" overlay={0.7} />
        </div>
        <PageHeader index="00" kicker={story.intro.kicker} title={story.intro.heading} description={story.intro.body} />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-6 pb-32 lg:px-10">
        {/* narrative spine down the centre (desktop) */}
        <div className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/12 to-transparent lg:block" />
        {(story.chapters as Chapter[]).map((ch, i) => (
          <ChapterBlock key={ch.id} chapter={ch} index={i} />
        ))}
      </div>
    </PageShell>
  );
}

function ChapterBlock({ chapter, index }: { chapter: Chapter; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.15, 1, 1, 0.15]);
  const flip = index % 2 === 1;

  return (
    <div
      ref={ref}
      className="relative grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24"
    >
      {/* spine node */}
      <div className="absolute left-1/2 top-24 hidden -translate-x-1/2 lg:block">
        <span className="block h-3 w-3 rounded-full ring-4 ring-ink" style={{ background: chapter.color }} />
        <span
          className="absolute inset-0 h-3 w-3 animate-aura-pulse rounded-full blur-md"
          style={{ background: chapter.color }}
        />
      </div>

      {/* text */}
      <motion.div style={{ opacity, y }} className={flip ? 'lg:order-2 lg:pl-10' : 'lg:pr-10'}>
        <span className="font-tech text-sm uppercase tracking-[0.4em]" style={{ color: chapter.color }}>
          Chapter {chapter.no}
        </span>
        <h2 className="mt-3 font-display text-5xl uppercase leading-[0.9] text-frost sm:text-6xl">
          {chapter.title}
        </h2>
        <div className="mt-6 h-px w-16" style={{ background: chapter.color }} />
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-frost/75">{chapter.summary}</p>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-frost/45">{chapter.detail}</p>
      </motion.div>

      {/* image */}
      <motion.div style={{ opacity }} className={flip ? 'lg:order-1' : ''}>
        <div className="group relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-3xl border border-white/10">
          <div
            className="pointer-events-none absolute -inset-6 z-0 opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-70"
            style={{ background: `radial-gradient(circle at 50% 40%, ${chapter.color}, transparent 65%)` }}
          />
          <motion.div style={{ y: imgY }} className="absolute inset-0 scale-110">
            <SmartImage
              src={chapter.image}
              alt={chapter.title}
              label={chapter.title}
              color={chapter.color}
              wrapperClassName="h-full w-full"
              className="object-top transition-transform duration-700 group-hover:scale-105"
            />
          </motion.div>
          {/* gradient + tint */}
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
          <div className="absolute inset-0 mix-blend-overlay opacity-30" style={{ background: chapter.color }} />
          {/* ghost number */}
          <span
            className="absolute -bottom-6 right-3 font-display text-[9rem] font-bold leading-none text-white/10"
            style={{ WebkitTextStroke: `1px ${chapter.color}55` }}
          >
            {chapter.no}
          </span>
        </div>
      </motion.div>
    </div>
  );
}
