export interface NavLink {
  label: string;
  to: string;
}

export interface Stat {
  strength: number;
  agility: number;
  vitality: number;
  intelligence: number;
  perception: number;
  mana: number;
}

export interface Character {
  id: string;
  name: string;
  epithet: string;
  role: string;
  rank: string;
  originalRank?: string;
  class: string;
  affiliation: string;
  nationality: string;
  featured: boolean;
  tagline: string;
  color: string;
  accent: string;
  quote: string;
  voiceLine: string;
  description: string;
  abilities: string[];
  weapons: string[];
  stats: Stat;
  power: number;
  image: string;
  portrait: string;
}

export interface Shadow {
  id: string;
  name: string;
  epithet: string;
  grade: string;
  affiliation: string;
  tagline: string;
  color: string;
  accent: string;
  extractedFrom: string;
  quote: string;
  description: string;
  abilities: string[];
  power: number;
  image: string;
}

export interface Monarch {
  id: string;
  name: string;
  title: string;
  domain: string;
  alignment: string;
  color: string;
  accent: string;
  tagline: string;
  quote: string;
  description: string;
  power: number;
  image: string;
}

export interface Hunter {
  id: string;
  name: string;
  rank: string;
  class: string;
  nationality: string;
  guild: string;
  epithet: string;
  power: number;
  description: string;
  color: string;
}

export interface Guild {
  id: string;
  name: string;
  master: string;
  viceMaster: string;
  rankFocus: string;
  members: string;
  color: string;
  accent: string;
  epithet: string;
  description: string;
  emblem: string;
}

export interface Weapon {
  id: string;
  name: string;
  type: string;
  rarity: string;
  wielder: string;
  color: string;
  attack: number;
  effect: string;
  description: string;
  image: string;
}

export interface Skill {
  id: string;
  name: string;
  type: string;
  cost: string;
  cooldown: string;
  color: string;
  tier: string;
  description: string;
  effect: string;
}

export interface Gate {
  id: string;
  rank: string;
  name: string;
  threat: string;
  color: string;
  boss: string;
  description: string;
  clearRate: number;
}

export interface Chapter {
  id: string;
  no: string;
  title: string;
  color: string;
  summary: string;
  detail: string;
  image: string;
}

export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  color: string;
  description: string;
}

export interface Episode {
  id: string;
  no: number;
  title: string;
  runtime: string;
  synopsis: string;
  thumb: string;
}

export interface Season {
  id: string;
  label: string;
  episodes: Episode[];
}

export interface Trailer {
  id: string;
  title: string;
  duration: string;
  youtubeId: string;
  poster: string;
  description: string;
  featured: boolean;
}

export interface NewsItem {
  id: string;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  featured: boolean;
}

export interface Faq {
  id: string;
  q: string;
  a: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  src: string;
  w: number;
  h: number;
  color: string;
}
