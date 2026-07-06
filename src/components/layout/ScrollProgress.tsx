import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  return (
    <motion.div
      className="fixed left-0 top-0 z-[190] h-[3px] w-full origin-left bg-gradient-to-r from-accent via-aura to-arcane"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}
