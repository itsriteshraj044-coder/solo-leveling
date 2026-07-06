import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiArrowDown, HiArrowRight } from 'react-icons/hi';
import PageShell from '../components/ui/PageShell';
import { LinkButton } from '../components/ui/Button';
import SectionHeading from '../components/ui/SectionHeading';
import Marquee from '../components/ui/Marquee';
import PowerBar from '../components/ui/PowerBar';
import SmartImage from '../components/ui/SmartImage';
import BackgroundVideo from '../components/ui/BackgroundVideo';
import TiltCard from '../components/ui/TiltCard';
import { useReveal } from '../hooks/useReveal';
import { useAppStore } from '../store/useAppStore';

import site from '../data/site.json';
import characters from '../data/characters.json';
import story from '../data/story.json';
import shadows from '../data/shadows.json';
import monarchs from '../data/monarchs.json';
import type { Character, Shadow, Monarch } from '../types';

const featured = (characters as Character[]).filter((c) => c.featured);
const hero = (characters as Character[])[0];

export default function Home() {
  return (
    <PageShell
      seo={{
        title: '',
        path: '/',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: site.title,
          description: site.description,
          url: site.url,
        },
      }}
    >
      <HeroSection />
      <MarqueeBand />
      <StatsBand />
      <SpotlightSection />
      <StoryPreview />
      <ShadowArmyPreview />
      <MonarchTeaser />
      <FinalCta />
    </PageShell>
  );
}

/* ------------------------------------------------------------------ */

function HeroSection() {
  const loaded = useAppStore((s) => s.loaded);

  return (
    <section className="relative h-[100svh] w-full overflow-hidden">
      {/* real Solo Leveling animated loop (4K), poster = key visual fallback */}
      <BackgroundVideo src="/videos/hero.mp4" poster="/backgrounds/hero.jpg" overlay={0.18} />

      {/* keep the 4K image vivid: only darken the left (behind text) + bottom for legibility */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/25 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink" />

      <div className="relative z-10 flex h-full flex-col justify-center px-6 lg:px-16">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-4 inline-flex items-center gap-3 font-tech text-xs uppercase tracking-[0.5em] text-accent sm:text-sm"
        >
          <span className="h-px w-10 bg-accent/60" />
          {site.hero.kicker}
        </motion.p>

        <h1 className="text-hero font-display uppercase text-frost">
          {site.hero.titleLines.map((line, i) => (
            <span key={line} className="block overflow-hidden">
              <motion.span
                className="block aura-text"
                initial={{ y: '110%' }}
                animate={loaded ? { y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={loaded ? { opacity: 1 } : {}}
          transition={{ delay: 0.9, duration: 1 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-frost/70 sm:text-lg"
        >
          {site.hero.paragraph}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <LinkButton to={site.hero.primaryCta.to}>
            {site.hero.primaryCta.label}
            <HiArrowRight />
          </LinkButton>
          <LinkButton to={site.hero.secondaryCta.to} variant="outline">
            {site.hero.secondaryCta.label}
          </LinkButton>
        </motion.div>
      </div>

      {/* scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={loaded ? { opacity: 1 } : {}}
        transition={{ delay: 1.6 }}
        className="absolute inset-x-0 bottom-8 z-10 flex flex-col items-center gap-2 text-frost/50"
      >
        <span className="font-tech text-[10px] uppercase tracking-[0.4em]">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <HiArrowDown />
        </motion.div>
      </motion.div>
    </section>
  );
}

function MarqueeBand() {
  return (
    <div className="border-y border-white/5 bg-ink/60 py-6">
      <Marquee items={['Arise', 'Shadow Monarch', 'Only I Level Up', 'Enter the Gate', 'Command the Army', 'S-Rank']} />
    </div>
  );
}

function StatsBand() {
  const ref = useReveal({ stagger: 0.12 });
  return (
    <section className="mx-auto max-w-[1600px] px-6 py-20 lg:px-10">
      <div ref={ref} data-reveal-children="true" className="grid grid-cols-2 gap-6 md:grid-cols-4">
        {site.stats.map((s) => (
          <div key={s.label} className="relative rounded-2xl border border-white/8 bg-panel/30 p-6 text-center">
            <div className="pointer-events-none absolute inset-0 rounded-2xl bg-aura/5 opacity-0 transition-opacity hover:opacity-100" />
            <div className="font-tech text-4xl font-bold tabular-nums text-frost sm:text-5xl">
              {s.value.toLocaleString()}
              <span className="text-aura">{s.suffix}</span>
            </div>
            <p className="mt-2 font-tech text-xs uppercase tracking-[0.25em] text-frost/50">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function SpotlightSection() {
  return (
    <section className="relative mx-auto max-w-[1600px] px-6 py-24 lg:px-10">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-3 font-tech text-xs uppercase tracking-[0.4em] text-aura">The Protagonist</p>
          <h2 className="text-section font-display uppercase leading-none text-frost">{hero.name}</h2>
          <p className="mt-2 font-tech text-lg text-accent">{hero.epithet}</p>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-frost/60">{hero.description}</p>

          <div className="mt-8 grid max-w-md grid-cols-1 gap-4 sm:grid-cols-2">
            <PowerBar label="Strength" value={hero.stats.strength} max={210} color={hero.color} />
            <PowerBar label="Agility" value={hero.stats.agility} max={210} color={hero.color} />
            <PowerBar label="Mana" value={hero.stats.mana} max={210} color={hero.color} />
            <PowerBar label="Intelligence" value={hero.stats.intelligence} max={210} color={hero.color} />
          </div>

          <div className="mt-8">
            <LinkButton to={`/characters/${hero.id}`}>
              View Full Profile <HiArrowRight />
            </LinkButton>
          </div>
        </motion.div>

        <TiltCard glareColor="rgba(124,58,237,0.3)">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10">
            {/* real Solo Leveling animated loop; full-body art is the poster fallback */}
            <video
              className="absolute inset-0 h-full w-full object-cover [object-position:70%_center]"
              src="/videos/protagonist.mp4"
              poster={hero.portrait}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
            <blockquote className="absolute bottom-6 left-6 right-6 font-display text-2xl uppercase leading-tight text-frost">
              “{hero.quote}”
            </blockquote>
          </div>
        </TiltCard>
      </div>
    </section>
  );
}

function StoryPreview() {
  return (
    <section className="mx-auto max-w-[1600px] px-6 py-24 lg:px-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading kicker="The Journey" title="From Weakest to Sovereign" description={story.intro.body} />
        <LinkButton to="/story" variant="ghost">
          Full Story <HiArrowRight />
        </LinkButton>
      </div>

      <div className="mask-fade-x mt-12 flex gap-5 overflow-x-auto pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {story.chapters.map((ch, i) => (
          <motion.article
            key={ch.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="group relative w-[300px] shrink-0 overflow-hidden rounded-2xl border border-white/8 bg-panel/30 p-6"
          >
            <div
              className="absolute inset-x-0 top-0 h-1"
              style={{ background: `linear-gradient(90deg, ${ch.color}, transparent)` }}
            />
            <span className="font-tech text-5xl font-bold text-white/10">{ch.no}</span>
            <h3 className="mt-3 font-display text-2xl uppercase leading-tight text-frost">{ch.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-frost/55">{ch.summary}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function ShadowArmyPreview() {
  const army = shadows as Shadow[];
  return (
    <section className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(124,58,237,0.15),transparent_60%)]" />
      <div className="relative mx-auto max-w-[1600px] px-6 lg:px-10">
        <SectionHeading
          align="center"
          kicker="Arise"
          title="The Shadow Army"
          description="Every fallen enemy becomes a soldier. Command marshals, knights and beasts extracted from the deadliest gates."
        />
        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {army.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="group relative overflow-hidden rounded-xl border border-white/8 bg-panel/30"
            >
              <SmartImage
                src={s.image}
                alt={s.name}
                label={s.name}
                color={s.color}
                accent={s.accent}
                wrapperClassName="aspect-square"
                className="transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3">
                <p className="font-display text-lg uppercase leading-none text-frost">{s.name}</p>
                <p className="font-tech text-[9px] uppercase tracking-widest" style={{ color: s.accent }}>
                  {s.grade}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <LinkButton to="/shadow-army">
            Command the Army <HiArrowRight />
          </LinkButton>
        </div>
      </div>
    </section>
  );
}

function MonarchTeaser() {
  const list = (monarchs as Monarch[]).slice(0, 4);
  return (
    <section className="mx-auto max-w-[1600px] px-6 py-24 lg:px-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading kicker="The Enemy" title="The Nine Monarchs" />
        <LinkButton to="/monarchs" variant="ghost">
          All Monarchs <HiArrowRight />
        </LinkButton>
      </div>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((m, i) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="group relative overflow-hidden rounded-2xl border border-white/8 bg-panel/30 p-6"
          >
            <div
              className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-40"
              style={{ background: m.color }}
            />
            <p className="font-tech text-xs uppercase tracking-[0.3em]" style={{ color: m.accent }}>
              {m.title}
            </p>
            <h3 className="mt-2 font-display text-3xl uppercase leading-none text-frost">{m.name}</h3>
            <p className="mt-3 text-sm leading-relaxed text-frost/55">{m.tagline}</p>
            <div className="mt-6">
              <PowerBar label="Threat" value={m.power} color={m.color} />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="relative overflow-hidden py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.2),transparent_60%)]" />
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-section font-display uppercase leading-none text-frost"
        >
          The Gate is <span className="aura-text">Open</span>
        </motion.h2>
        <p className="mx-auto mt-6 max-w-xl text-frost/60">
          Explore the full world of Solo Leveling — hunters, guilds, monarchs and the shadows that answer only to their King.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <LinkButton to="/characters">Meet the Hunters</LinkButton>
          <LinkButton to="/timeline" variant="outline">
            Explore the Timeline
          </LinkButton>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm text-frost/40">
          {featured.map((c) => (
            <Link key={c.id} to={`/characters/${c.id}`} data-cursor="hover" className="font-display text-lg uppercase tracking-wide transition hover:text-accent">
              {c.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
