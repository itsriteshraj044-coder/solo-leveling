import { useEffect, useRef, useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { cn } from '../../utils/cn';

interface Props {
  /** optional background video; when omitted the poster image is shown with a slow Ken-Burns pan */
  src?: string;
  poster?: string;
  className?: string;
  /** dim overlay opacity 0..1 */
  overlay?: number;
}

/**
 * Autoplaying, muted, looping background video. Loads only after first paint,
 * fades in when ready, and falls back to the poster image when reduced-motion
 * is preferred or the video fails to load. When `src` is omitted it renders a
 * static (Ken-Burns) background image only.
 */
export default function BackgroundVideo({ src, poster, className, overlay = 0.45 }: Props) {
  const reduced = useAppStore((s) => s.reducedMotion);
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // defer video work until the browser is idle to protect first paint
    const id = window.setTimeout(() => setMounted(true), 200);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (mounted && ref.current && !reduced) {
      ref.current.play().catch(() => setFailed(true));
    }
  }, [mounted, reduced]);

  const showVideo = Boolean(src) && mounted && !reduced && !failed;

  return (
    <div className={cn('absolute inset-0 overflow-hidden', className)} aria-hidden="true">
      {poster && (
        <img
          src={poster}
          alt=""
          className={cn(
            'absolute inset-0 h-full w-full object-cover transition-opacity duration-1000',
            ready ? 'opacity-0' : 'opacity-100',
            (reduced || !src) && 'animate-[kenburns_24s_ease-in-out_infinite_alternate] opacity-100',
          )}
        />
      )}
      {showVideo && (
        <video
          ref={ref}
          className={cn('absolute inset-0 h-full w-full object-cover transition-opacity duration-1000', ready ? 'opacity-100' : 'opacity-0')}
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          preload="auto"
          onCanPlay={() => setReady(true)}
          onError={() => setFailed(true)}
        />
      )}
      <div className="absolute inset-0 bg-ink" style={{ opacity: overlay }} />
    </div>
  );
}
