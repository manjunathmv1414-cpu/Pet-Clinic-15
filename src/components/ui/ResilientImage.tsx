import React, { useState } from 'react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  aspectClass?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
  aspectClass = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#E5EFE7] via-[#F7F5EE] to-[#B8CDB8]/45 text-[#174B40] p-6 text-center ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 64 64"
          className="w-12 h-12 mb-3 opacity-80"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="32" cy="32" r="26" stroke="#174B40" strokeWidth="1.5" strokeDasharray="3 3" />
          <path
            d="M32 18C26 24 23 30 23 36C23 41 27 45 32 45C37 45 41 41 41 36C41 30 38 24 32 18Z"
            fill="#B8CDB8"
            stroke="#174B40"
            strokeWidth="1.5"
          />
          <path d="M32 25V39M25 32H39" stroke="#174B40" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span className="font-serif italic text-sm text-[#174B40]/85 max-w-[22ch]">
          {fallbackLabel || alt}
        </span>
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
