import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiArrowLeft, HiArrowRight } from 'react-icons/hi';
import PageShell from '../components/ui/PageShell';
import SmartImage from '../components/ui/SmartImage';
import PowerBar from '../components/ui/PowerBar';
import RankBadge from '../components/ui/RankBadge';
import TiltCard from '../components/ui/TiltCard';
import { LinkButton } from '../components/ui/Button';
import characters from '../data/characters.json';
import type { Character } from '../types';

export default function CharacterDetail() {
  const { id } = useParams();
  const list = characters as Character[];
  const idx = list.findIndex((c) => c.id === id);
  const character = list[idx];

  if (!character) {
    return (
      <PageShell seo={{ title: 'Not found', path: `/characters/${id}` }}>
        <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 px-6 text-center">
          <h1 className="text-section font-display uppercase text-frost">Hunter not found</h1>
          <LinkButton to="/characters">
            <HiArrowLeft /> Back to Characters
          </LinkButton>
        </div>
      </PageShell>
    );
  }

  const next = list[(idx + 1) % list.length];
  const statEntries = Object.entries(character.stats);

  return (
    <PageShell
      seo={{
        title: character.name,
        path: `/characters/${character.id}`,
        description: `${character.name} — ${character.epithet}. ${character.description}`,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: character.name,
          alternateName: character.epithet,
          description: character.description,
        },
      }}
    >
      {/* cinematic banner */}
      <section className="relative min-h-[100svh] overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: `radial-gradient(ellipse at 30% 30%, ${character.color}33, transparent 55%)` }}
        />
        <div className="pointer-events-none absolute right-0 top-1/4 select-none font-display text-[30vw] uppercase leading-none text-white/[0.03]">
          {character.rank}
        </div>

        <div className="relative mx-auto grid min-h-[100svh] max-w-[1600px] items-center gap-12 px-6 pt-32 lg:grid-cols-2 lg:px-10">
          <div>
            <Link
              to="/characters"
              data-cursor="hover"
              className="mb-6 inline-flex items-center gap-2 text-sm text-frost/50 transition hover:text-accent"
            >
              <HiArrowLeft /> All Characters
            </Link>

            <div className="mb-4 flex items-center gap-3">
              <RankBadge rank={character.rank} />
              {character.originalRank && (
                <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-frost/50">
                  Started as {character.originalRank}-Rank
                </span>
              )}
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-tech text-sm uppercase tracking-[0.35em]"
              style={{ color: character.accent }}
            >
              {character.epithet}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mt-2 font-display text-[clamp(3rem,10vw,8rem)] uppercase leading-[0.85] text-frost"
            >
              {character.name}
            </motion.h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-frost/65">{character.description}</p>

            <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-4 text-sm sm:max-w-md">
              <Detail label="Class" value={character.class} />
              <Detail label="Affiliation" value={character.affiliation} />
              <Detail label="Nationality" value={character.nationality} />
              <Detail label="Power" value={`${character.power} / 99`} />
            </div>
          </div>

          <TiltCard glareColor={`${character.accent}40`} max={8}>
            <div className="relative overflow-hidden rounded-3xl border border-white/10">
              <SmartImage
                src={character.portrait}
                alt={character.name}
                label={character.name}
                color={character.color}
                accent={character.accent}
                wrapperClassName="aspect-[4/5]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />
              <blockquote className="absolute bottom-8 left-8 right-8 font-display text-3xl uppercase leading-tight text-frost">
                “{character.quote}”
              </blockquote>
            </div>
          </TiltCard>
        </div>
      </section>

      {/* stats + abilities */}
      <section className="mx-auto max-w-[1600px] px-6 py-24 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="mb-8 font-display text-3xl uppercase text-frost">Combat Stats</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {statEntries.map(([k, v]) => (
                <PowerBar key={k} label={k} value={v} max={210} color={character.color} />
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-8 font-display text-3xl uppercase text-frost">Abilities & Arsenal</h2>
            <div className="mb-6 flex flex-wrap gap-2">
              {character.abilities.map((a) => (
                <span
                  key={a}
                  className="rounded-full border border-aura/30 bg-aura/10 px-4 py-2 text-sm text-accent"
                >
                  {a}
                </span>
              ))}
            </div>
            <h3 className="mb-3 font-tech text-xs uppercase tracking-[0.3em] text-frost/50">Weapons</h3>
            <ul className="space-y-2">
              {character.weapons.map((w) => (
                <li key={w} className="flex items-center gap-3 text-frost/80">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: character.accent }} />
                  {w}
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl border border-white/8 bg-panel/30 p-6">
              <p className="font-tech text-xs uppercase tracking-[0.3em] text-aura">Voice Line</p>
              <p className="mt-2 font-display text-2xl uppercase leading-tight text-frost">“{character.voiceLine}”</p>
            </div>
          </div>
        </div>

        <div className="mt-20 flex items-center justify-between border-t border-white/8 pt-10">
          <span className="text-sm text-frost/40">Next Hunter</span>
          <Link
            to={`/characters/${next.id}`}
            data-cursor="hover"
            className="group flex items-center gap-4 text-right"
          >
            <div>
              <p className="font-tech text-xs uppercase tracking-widest" style={{ color: next.accent }}>
                {next.epithet}
              </p>
              <p className="font-display text-3xl uppercase text-frost transition group-hover:text-accent">{next.name}</p>
            </div>
            <HiArrowRight className="text-2xl text-frost/50 transition group-hover:translate-x-1 group-hover:text-accent" />
          </Link>
        </div>
      </section>
    </PageShell>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-tech text-[10px] uppercase tracking-[0.3em] text-frost/40">{label}</dt>
      <dd className="mt-1 text-frost/90">{value}</dd>
    </div>
  );
}
