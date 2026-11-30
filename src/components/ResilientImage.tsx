import React, { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackIcon?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel = 'Alba Journeys Riviera',
  fallbackIcon = 'landscape',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-primary via-primary-container to-surface-tint flex flex-col items-center justify-center p-6 text-center text-primary-fixed"
      >
        <span className="material-symbols-outlined text-[36px] mb-2 opacity-90">{fallbackIcon}</span>
        <span className="text-xs font-semibold uppercase tracking-widest opacity-85">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
};
