import { useState, type ImgHTMLAttributes } from 'react';
import { buildPlaceholder } from '../../utils/placeholder';
import { cn } from '../../utils/cn';

interface SmartImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  /** used to generate an on-brand fallback if the real asset is missing */
  label?: string;
  color?: string;
  accent?: string;
  wrapperClassName?: string;
  /** slow cinematic Ken-Burns motion so the image is always "alive" (default on) */
  motion?: boolean;
}

/**
 * Lazy, responsive image with a graceful branded SVG fallback so missing
 * (copyrighted) assets never render as broken images. Fades in on load.
 */
export default function SmartImage({
  src,
  alt,
  label,
  color,
  accent,
  className,
  wrapperClassName,
  motion = true,
  ...rest
}: SmartImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const finalSrc = failed ? buildPlaceholder(label ?? alt, color, accent) : src;

  return (
    <span className={cn('relative block overflow-hidden bg-panel/40', wrapperClassName)}>
      {!loaded && <span className="absolute inset-0 animate-pulse bg-gradient-to-br from-panel to-ink" />}
      <img
        src={finalSrc}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (!failed) setFailed(true);
          setLoaded(true);
        }}
        className={cn(
          'h-full w-full object-cover transition-opacity duration-700',
          loaded ? 'opacity-100' : 'opacity-0',
          motion && !failed && 'img-motion',
          className,
        )}
        {...rest}
      />
    </span>
  );
}
