import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import RootLayout from './layouts/RootLayout';
import Loader from './components/feedback/Loader';
import PageFallback from './components/feedback/PageFallback';
import { useAppStore } from './store/useAppStore';
import { usePrefersReducedMotion } from './hooks/useMediaQuery';

const Home = lazy(() => import('./pages/Home'));
const Story = lazy(() => import('./pages/Story'));
const Characters = lazy(() => import('./pages/Characters'));
const CharacterDetail = lazy(() => import('./pages/CharacterDetail'));
const ShadowArmy = lazy(() => import('./pages/ShadowArmy'));
const Monarchs = lazy(() => import('./pages/Monarchs'));
const Hunters = lazy(() => import('./pages/Hunters'));
const Guilds = lazy(() => import('./pages/Guilds'));
const Weapons = lazy(() => import('./pages/Weapons'));
const Skills = lazy(() => import('./pages/Skills'));
const Gates = lazy(() => import('./pages/Gates'));
const Timeline = lazy(() => import('./pages/Timeline'));
const Episodes = lazy(() => import('./pages/Episodes'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Trailers = lazy(() => import('./pages/Trailers'));
const News = lazy(() => import('./pages/News'));
const Faq = lazy(() => import('./pages/Faq'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

/** Scrolls to top on route change (Lenis-aware). */
function ScrollReset() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

export default function App() {
  const location = useLocation();
  const setReducedMotion = useAppStore((s) => s.setReducedMotion);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    setReducedMotion(reduced);
  }, [reduced, setReducedMotion]);

  return (
    <>
      <Loader />
      <ScrollReset />
      <RootLayout>
        <Suspense fallback={<PageFallback />}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/story" element={<Story />} />
              <Route path="/characters" element={<Characters />} />
              <Route path="/characters/:id" element={<CharacterDetail />} />
              <Route path="/shadow-army" element={<ShadowArmy />} />
              <Route path="/monarchs" element={<Monarchs />} />
              <Route path="/hunters" element={<Hunters />} />
              <Route path="/guilds" element={<Guilds />} />
              <Route path="/weapons" element={<Weapons />} />
              <Route path="/skills" element={<Skills />} />
              <Route path="/gates" element={<Gates />} />
              <Route path="/timeline" element={<Timeline />} />
              <Route path="/episodes" element={<Episodes />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/trailers" element={<Trailers />} />
              <Route path="/news" element={<News />} />
              <Route path="/faq" element={<Faq />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </RootLayout>
    </>
  );
}
