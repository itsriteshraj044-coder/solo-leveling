import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import Seo from '../seo/Seo';

interface Props {
  children: ReactNode;
  seo: { title: string; description?: string; path: string; jsonLd?: Record<string, unknown> };
}

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.35, ease: 'easeIn' as const } },
};

/** Wraps a page with SEO tags, an animated route transition and top padding. */
export default function PageShell({ children, seo }: Props) {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="enter" exit="exit">
      <Seo {...seo} />
      {children}
    </motion.div>
  );
}
