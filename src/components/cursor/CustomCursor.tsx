import { useEffect, useRef } from 'react';
import { useAppStore } from '../../store/useAppStore';

/**
 * Magnetic energy cursor with a trailing aura ring. Runs entirely on rAF with
 * refs (no React re-renders). Expands over elements marked data-cursor="hover".
 */
export default function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const variant = useAppStore((s) => s.cursorVariant);
  const setCursorVariant = useAppStore((s) => s.setCursorVariant);

  useEffect(() => {
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { ...target };

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (dot.current) {
        dot.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }
    };

    let raf = 0;
    const loop = () => {
      ringPos.x += (target.x - ringPos.x) * 0.18;
      ringPos.y += (target.y - ringPos.y) * 0.18;
      if (ring.current) {
        ring.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    // event delegation for hover targets
    const onOver = (e: Event) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('a, button, [data-cursor]');
      if (!el) return setCursorVariant('default');
      const v = el.dataset.cursor;
      setCursorVariant(v === 'view' ? 'view' : 'hover');
    };
    const onOut = (e: Event) => {
      if (!(e.target as HTMLElement).closest('a, button, [data-cursor]')) setCursorVariant('default');
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver);
    document.addEventListener('pointerout', onOut);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerout', onOut);
    };
  }, [setCursorVariant]);

  const ringSize = variant === 'hover' ? 64 : variant === 'view' ? 84 : 34;

  return (
    <div className="pointer-events-none fixed inset-0 z-[250] hidden md:block" aria-hidden="true">
      <div
        ref={dot}
        className="fixed left-0 top-0 h-2 w-2 rounded-full bg-accent mix-blend-screen"
        style={{ boxShadow: '0 0 10px 2px rgba(56,189,248,0.9)' }}
      />
      <div
        ref={ring}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border border-aura/70 transition-[width,height,background-color] duration-200 ease-out mix-blend-screen"
        style={{
          width: ringSize,
          height: ringSize,
          backgroundColor: variant === 'default' ? 'transparent' : 'rgba(59,130,246,0.08)',
          boxShadow: '0 0 24px -6px rgba(59,130,246,0.7)',
        }}
      >
        {variant === 'view' && (
          <span className="font-tech text-[9px] uppercase tracking-widest text-accent">View</span>
        )}
      </div>
    </div>
  );
}
