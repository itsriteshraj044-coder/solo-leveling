import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Character } from '../../types';
import SmartImage from '../ui/SmartImage';
import RankBadge from '../ui/RankBadge';
import TiltCard from '../ui/TiltCard';

export default function CharacterCard({ character, index = 0 }: { character: Character; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay: index * 0.06 }}
    >
      <TiltCard glareColor={`${character.accent}33`} className="h-full">
        <Link
          to={`/characters/${character.id}`}
          data-cursor="view"
          className="group relative block h-full overflow-hidden rounded-2xl border border-white/8 bg-panel/30"
        >
          <div className="relative aspect-[3/4] overflow-hidden">
            <SmartImage
              src={character.image}
              alt={character.name}
              label={character.name}
              color={character.color}
              accent={character.accent}
              wrapperClassName="h-full w-full"
              className="object-top [transform-origin:top] transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
            <div
              className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: `radial-gradient(circle at 50% 30%, ${character.color}22, transparent 60%)` }}
            />
            <div className="absolute left-4 top-4">
              <RankBadge rank={character.rank} />
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 p-5">
            <p className="font-tech text-[10px] uppercase tracking-[0.3em]" style={{ color: character.accent }}>
              {character.epithet}
            </p>
            <h3 className="mt-1 font-display text-3xl uppercase leading-none text-frost">{character.name}</h3>
            <p className="mt-2 line-clamp-2 text-xs text-frost/50">{character.tagline}</p>
          </div>
        </Link>
      </TiltCard>
    </motion.div>
  );
}
