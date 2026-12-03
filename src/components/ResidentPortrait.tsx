import React, { useState } from 'react';
import { NoturnaMascot } from './NoturnaMascot';
import { ResidentIllustrationSvg } from './TattooArtworkSvg';

interface ResidentPortraitProps {
  src: string;
  alt: string;
  artistName: string;
  discipline?: string;
  className?: string;
}

export const ResidentPortrait: React.FC<ResidentPortraitProps> = ({
  src,
  alt,
  artistName,
  discipline = '',
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (src.startsWith('svg:')) {
    const seed = src.replace('svg:', '');
    return (
      <div className={`w-full h-full ${className}`}>
        <ResidentIllustrationSvg
          seed={seed}
          name={artistName}
          discipline={discipline}
        />
      </div>
    );
  }

  if (hasError) {
    return (
      <div className="w-full h-full bg-[#111111] text-[#F8F8F6] flex flex-col items-center justify-center p-4 text-center">
        <NoturnaMascot size="badge" className="mb-2" />
        <span className="font-display text-lg font-extrabold uppercase text-[#D9FF00]">
          {artistName}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover object-top ${className}`}
    />
  );
};
