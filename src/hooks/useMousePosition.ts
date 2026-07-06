import { useEffect, useRef } from 'react';

export interface Pointer {
  x: number;
  y: number;
  /** normalized -1..1 relative to viewport centre */
  nx: number;
  ny: number;
}

/**
 * Tracks the pointer in a ref (no re-renders) so 3D scenes and parallax layers
 * can read it every animation frame cheaply.
 */
export function useMousePosition(): React.MutableRefObject<Pointer> {
  const pointer = useRef<Pointer>({ x: 0, y: 0, nx: 0, ny: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const { innerWidth: w, innerHeight: h } = window;
      pointer.current = {
        x: e.clientX,
        y: e.clientY,
        nx: (e.clientX / w) * 2 - 1,
        ny: (e.clientY / h) * 2 - 1,
      };
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return pointer;
}
