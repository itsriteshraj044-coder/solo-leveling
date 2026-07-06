import { motion } from 'framer-motion';
import PageShell from '../components/ui/PageShell';
import { LinkButton } from '../components/ui/Button';

export default function NotFound() {
  return (
    <PageShell seo={{ title: '404 — Lost in the Gate', path: '/404' }}>
      <section className="relative grid min-h-[100svh] place-items-center overflow-hidden px-6 text-center">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.2),transparent_60%)]" />
        <div className="relative">
          <motion.h1
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="font-display text-[clamp(6rem,28vw,20rem)] leading-none aura-text"
          >
            404
          </motion.h1>
          <p className="mt-2 font-tech text-sm uppercase tracking-[0.4em] text-frost/60">Gate Not Found</p>
          <p className="mx-auto mt-4 max-w-md text-frost/50">
            This dungeon has collapsed, or was never here. The System cannot locate the page you seek.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <LinkButton to="/">Return Home</LinkButton>
            <LinkButton to="/characters" variant="outline">Meet the Hunters</LinkButton>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
