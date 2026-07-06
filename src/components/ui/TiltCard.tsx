import { useRef, type ReactNode } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { cn } from '../../utils/cn';

interface Props {
  children: ReactNode;
  className?: string;
  glareColor?: string;
  max?: number;
}

/**
 * Pointer-driven 3D tilt with a moving glare highlight. Uses direct DOM writes
 * for 60fps and disables itself when reduced-motion is active.
 */
export default function TiltCard({ children, className, glareColor = 'rgba(56,189,248,0.25)', max = 10 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const glare = useRef<HTMLDivElement>(null);
  const reduced = useAppStore((s) => s.reducedMotion);

  const onMove = (e: React.PointerEvent) => {
    if (reduced || !ref.current) return;
    const el = ref.current;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * max * 2;
    const ry = (px - 0.5) * max * 2;
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.02)`;
    if (glare.current) {
      glare.current.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, ${glareColor}, transparent 55%)`;
    }
  };

  const reset = () => {
    if (!ref.current) return;
    ref.current.style.transform = 'perspective(900px) rotateX(0) rotateY(0) scale(1)';
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={cn('relative transition-transform duration-300 ease-out will-change-transform', className)}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {children}
      <div ref={glare} className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-70" aria-hidden="true" />
    </div>
  );
}
