import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface MockupImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

/**
 * Resilient mockup image component with clean fallback container per zero-broken-image policy.
 */
export function MockupImage({ src, alt, fallbackTitle, className = '' }: MockupImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center gap-2 bg-[#F2EDE6] text-[#5C534E] px-6 text-center ${className}`}
      >
        <ImageOff className="w-6 h-6 text-[#6B0F1A]/60" aria-hidden="true" />
        <span className="text-sm font-medium text-[#1C1917]">{fallbackTitle}</span>
        <span className="text-xs text-[#5C534E]">Mockup preview unavailable</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
