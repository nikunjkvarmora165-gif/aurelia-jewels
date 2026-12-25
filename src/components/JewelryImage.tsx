import { useState } from 'react';
import { Gem } from 'lucide-react';
import { resolveAssetPath } from '../utils/assets';

interface JewelryImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  objectPosition?: string;
  scale?: number;
  filter?: string;
  eager?: boolean;
}

export function JewelryImage({
  src,
  alt,
  title,
  className = '',
  objectPosition = 'center center',
  scale = 1,
  filter,
  eager = false,
}: JewelryImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F4EFE6] via-[#EAE0CE] to-[#DFD2BA] p-6 text-center text-[#9A742B] ${className}`}
      >
        <Gem className="mb-3 h-7 w-7 stroke-[1.25]" aria-hidden="true" />
        {title && (
          <span className="font-display text-lg tracking-wide text-[#1C1610]">
            {title}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={resolveAssetPath(src)}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{
        objectPosition,
        transformOrigin: objectPosition,
        transform: scale !== 1 ? `scale(${scale})` : undefined,
        filter: filter || undefined,
      }}
      className={`h-full w-full object-cover transition-transform duration-700 ease-out ${className}`}
    />
  );
}
