import { useEffect, useRef, useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  className?: string;
  aspectClass?: string;
  fit?: 'cover' | 'contain';
  objectPositionClass?: string;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  className = '',
  aspectClass = 'aspect-[16/10]',
  fit = 'cover',
  objectPositionClass = 'object-center',
  priority = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setHasError(false);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  if (hasError) {
    return (
      <div
        className={`relative overflow-hidden bg-[#12151C] text-white flex flex-col justify-end p-6 ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-25 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 20%, #1449B8 0%, transparent 55%)',
          }}
        />
        <div className="relative z-10 max-w-md">
          <p className="font-mono text-xs tracking-wider text-white/60 uppercase mb-2">
            Visual Archive
          </p>
          <p className="text-base font-semibold leading-snug text-white">
            {fallbackTitle}
          </p>
          {fallbackSubtitle && (
            <p className="mt-1.5 text-xs text-white/70 leading-relaxed">
              {fallbackSubtitle}
            </p>
          )}
        </div>
      </div>
    );
  }

  const containerBg = fit === 'contain' ? 'bg-[#F4F7FC]' : 'bg-[#EEF2F7]';

  return (
    <div
      className={`relative overflow-hidden ${containerBg} ${aspectClass} ${className}`}
    >
      {!loaded && (
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#EDF2FA] via-[#F5F8FD] to-[#E9F0FA] animate-pulse"
          aria-hidden="true"
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onLoad={() => setLoaded(true)}
        onError={() => setHasError(true)}
        className={`w-full h-full transition-all duration-500 ease-out ${
          fit === 'contain'
            ? 'object-contain p-2 sm:p-3'
            : `object-cover ${objectPositionClass}`
        } ${loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.012]'}`}
      />
    </div>
  );
}
