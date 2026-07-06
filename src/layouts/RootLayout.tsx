import { type ReactNode, useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ScrollProgress from '../components/layout/ScrollProgress';
import CustomCursor from '../components/cursor/CustomCursor';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import { useIsMobile } from '../hooks/useMediaQuery';

export default function RootLayout({ children }: { children: ReactNode }) {
  useSmoothScroll();
  const isMobile = useIsMobile();

  useEffect(() => {
    // native cursor stays on touch / coarse pointers
    if (!isMobile) document.body.classList.add('custom-cursor');
    return () => document.body.classList.remove('custom-cursor');
  }, [isMobile]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-aura focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      {!isMobile && <CustomCursor />}
      <ScrollProgress />
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
