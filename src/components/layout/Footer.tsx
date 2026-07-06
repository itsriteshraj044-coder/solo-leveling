import { Link } from 'react-router-dom';
import { FaYoutube, FaInstagram, FaXTwitter, FaDiscord, FaTiktok, FaLink } from 'react-icons/fa6';
import { HiArrowUp } from 'react-icons/hi';
import nav from '../../data/navigation.json';
import site from '../../data/site.json';
import type { IconType } from 'react-icons';

// Explicit registry keeps react-icons tree-shakeable (a namespace import would
// bundle the entire FontAwesome set into the entry chunk).
const iconMap: Record<string, IconType> = {
  FaYoutube,
  FaInstagram,
  FaXTwitter,
  FaDiscord,
  FaTiktok,
  FaLink,
};

export default function Footer() {
  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-ink pt-20">
      <div className="pointer-events-none absolute -bottom-1/2 left-1/2 h-[70vh] w-[120vw] -translate-x-1/2 rounded-[50%] bg-arcane/10 blur-[140px]" />

      <div className="relative mx-auto max-w-[1600px] px-6 lg:px-10">
        <div className="flex flex-col gap-14 lg:flex-row lg:justify-between">
          <div className="max-w-sm">
            <Link to="/" className="font-display text-4xl tracking-[0.15em] text-frost">
              SOLO<span className="text-aura">·</span>LEVELING
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-frost/50">{site.hero.paragraph}</p>
            <div className="mt-6 flex gap-3">
              {site.social.map((s) => {
                const Icon = iconMap[s.icon] ?? FaLink;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={s.label}
                    data-cursor="hover"
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-frost/70 transition hover:-translate-y-1 hover:border-aura/50 hover:text-accent hover:shadow-aura"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid flex-1 grid-cols-2 gap-8 sm:grid-cols-4 lg:max-w-2xl">
            {nav.footer.map((col) => (
              <div key={col.heading}>
                <h3 className="mb-4 font-tech text-xs uppercase tracking-[0.3em] text-aura">{col.heading}</h3>
                <ul className="space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.to}>
                      <Link
                        to={l.to}
                        data-cursor="hover"
                        className="text-sm text-frost/50 transition hover:text-frost hover:underline underline-offset-4"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 border-t border-white/5 py-8">
          <p className="mx-auto max-w-4xl text-center text-[11px] leading-relaxed text-frost/35">
            {site.disclaimer}
          </p>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/5 py-6 sm:flex-row">
          <p className="text-xs text-frost/40">
            © {new Date().getFullYear()} {site.title} — Fan Experience. Built with React, Three.js &amp; GSAP.
          </p>
          <button
            onClick={toTop}
            data-cursor="hover"
            className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-frost/70 transition hover:border-aura/50 hover:text-accent"
          >
            Back to top
            <HiArrowUp className="transition group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
