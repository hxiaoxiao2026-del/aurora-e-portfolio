import { useState } from 'react';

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

  if (hasError) {
    return (
      <div
        className={`relative overflow-hidden bg-[#10151F] text-white flex flex-col justify-end p-6 ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-25 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 20%, #1664FF 0%, transparent 55%)',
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

  const containerBg = fit === 'contain' ? 'bg-[#F4F6FA]' : 'bg-[#EAECEF]';

  return (
    <div
      className={`relative overflow-hidden ${containerBg} ${aspectClass} ${className}`}
    >
      {!loaded && (
        <div
          className="absolute inset-0 bg-[#EAECEF] animate-pulse"
          aria-hidden="true"
        />
      )}
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onLoad={() => setLoaded(true)}
        onError={() => setHasError(true)}
        className={`w-full h-full transition-all duration-500 ${
          fit === 'contain'
            ? 'object-contain p-2 sm:p-3'
            : `object-cover ${objectPositionClass}`
        } ${loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.01]'}`}
      />
    </div>
  );
}
