import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import nav from '../../data/navigation.json';
import site from '../../data/site.json';
import { useAppStore } from '../../store/useAppStore';
import { cn } from '../../utils/cn';

const PRIMARY = nav.primary.slice(0, 7);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { menuOpen, toggleMenu, closeMenu } = useAppStore();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    closeMenu();
  }, [location.pathname, closeMenu]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        className={cn(
          'fixed inset-x-0 top-0 z-[180] transition-all duration-500',
          scrolled ? 'py-2' : 'py-4',
        )}
      >
        <div
          className={cn(
            'mx-auto flex max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-10 transition-all duration-500',
            scrolled && 'rounded-2xl border border-white/5 bg-ink/70 backdrop-blur-xl mx-3 lg:mx-8 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.8)]',
          )}
        >
          <Link to="/" className="group flex items-center gap-3 py-3" aria-label="Home">
            <span className="relative grid h-9 w-9 place-items-center">
              <span className="absolute inset-0 rounded-full bg-arcane/30 blur-md transition group-hover:bg-aura/40" />
              <svg viewBox="0 0 40 40" className="relative h-9 w-9">
                <defs>
                  <linearGradient id="navlg" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="100%" stopColor="#7C3AED" />
                  </linearGradient>
                </defs>
                <circle cx="20" cy="20" r="16" fill="none" stroke="url(#navlg)" strokeWidth="1.6" opacity="0.7" />
                <path d="M20 6 L26 20 L20 34 L14 20 Z" fill="url(#navlg)" />
              </svg>
            </span>
            <span className="font-display text-xl leading-none tracking-[0.2em] text-frost">
              SOLO<span className="text-aura">·</span>LVL
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {PRIMARY.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                data-cursor="hover"
                className={({ isActive }) =>
                  cn(
                    'relative rounded-full px-4 py-2 text-sm font-medium tracking-wide text-frost/70 transition hover:text-frost',
                    isActive && 'text-frost',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-full bg-white/5 ring-1 ring-aura/40"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/story"
              data-cursor="hover"
              className="hidden rounded-full border border-aura/40 bg-aura/10 px-5 py-2 text-sm font-semibold text-accent transition hover:bg-aura/20 hover:shadow-aura sm:inline-block"
            >
              Enter
            </Link>
            <button
              onClick={toggleMenu}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-frost transition hover:border-aura/50 hover:text-accent"
            >
              {menuOpen ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && <MobileDrawer onClose={closeMenu} />}
      </AnimatePresence>
    </>
  );
}

function MobileDrawer({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-[185] flex flex-col bg-ink/95 backdrop-blur-2xl noise"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="pointer-events-none absolute -top-1/3 left-1/2 h-[80vh] w-[80vh] -translate-x-1/2 rounded-full bg-arcane/20 blur-[120px]" />
      <div className="mt-24 flex-1 overflow-y-auto px-6 pb-16 sm:px-12">
        <p className="mb-6 font-tech text-xs uppercase tracking-[0.4em] text-aura">Navigate the world</p>
        <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
          {nav.primary.map((item, i) => (
            <motion.li
              key={item.to}
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 + i * 0.03 }}
            >
              <Link
                to={item.to}
                onClick={onClose}
                data-cursor="hover"
                className="group flex items-baseline gap-3 border-b border-white/5 py-3"
              >
                <span className="font-tech text-xs text-frost/30">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-display text-3xl tracking-wide text-frost/80 transition group-hover:translate-x-2 group-hover:text-accent sm:text-4xl">
                  {item.label}
                </span>
              </Link>
            </motion.li>
          ))}
        </ul>
        <p className="mt-10 max-w-md text-xs leading-relaxed text-frost/40">{site.disclaimer}</p>
      </div>
    </motion.div>
  );
}
