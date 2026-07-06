import { motion } from 'framer-motion';
import PageShell from '../components/ui/PageShell';
import PageHeader from '../components/ui/PageHeader';
import SmartImage from '../components/ui/SmartImage';
import news from '../data/news.json';
import type { NewsItem } from '../types';

function fmt(date: string) {
  return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

export default function News() {
  const list = news as NewsItem[];
  const featured = list.find((n) => n.featured) ?? list[0];
  const rest = list.filter((n) => n.id !== featured.id);

  return (
    <PageShell seo={{ title: 'News', path: '/news', description: 'The latest news and announcements from the world of Solo Leveling.' }}>
      <PageHeader index="✎" kicker="Dispatch" title="News & Updates" description="Announcements, releases and events from the Solo Leveling universe. (Illustrative fan content.)" />

      <div className="mx-auto max-w-[1600px] px-6 pb-28 lg:px-10">
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="group relative grid overflow-hidden rounded-3xl border border-white/8 bg-panel/30 lg:grid-cols-2"
        >
          <SmartImage src={featured.image} alt={featured.title} label={featured.title} wrapperClassName="aspect-video lg:aspect-auto lg:h-full" className="transition-transform duration-700 group-hover:scale-105" />
          <div className="flex flex-col justify-center p-8 lg:p-12">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-aura/20 px-3 py-1 font-tech text-[10px] uppercase tracking-widest text-accent">{featured.category}</span>
              <span className="text-xs text-frost/40">{fmt(featured.date)}</span>
            </div>
            <h2 className="mt-4 font-display text-4xl uppercase leading-none text-frost sm:text-5xl">{featured.title}</h2>
            <p className="mt-4 text-frost/60">{featured.excerpt}</p>
          </div>
        </motion.article>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((n, i) => (
            <motion.article
              key={n.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group overflow-hidden rounded-2xl border border-white/8 bg-panel/30"
            >
              <SmartImage src={n.image} alt={n.title} label={n.title} wrapperClassName="aspect-video" className="transition-transform duration-500 group-hover:scale-105" />
              <div className="p-5">
                <div className="flex items-center gap-2">
                  <span className="font-tech text-[10px] uppercase tracking-widest text-accent">{n.category}</span>
                  <span className="text-xs text-frost/40">· {fmt(n.date)}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl uppercase leading-none text-frost">{n.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-frost/55">{n.excerpt}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
