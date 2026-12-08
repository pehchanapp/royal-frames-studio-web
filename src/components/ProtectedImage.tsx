import React, { useState } from 'react';
import { Camera } from 'lucide-react';

interface ProtectedImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
}

/**
 * Resilient, right-click & drag-protected image component.
 * Guarantees zero broken image boxes by gracefully falling back to a styled editorial plate.
 */
export const ProtectedImage: React.FC<ProtectedImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'Royal Candid Editorial Frame',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority = 'auto',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1C1B1A] via-[#141418] to-[#0B0B0D] text-[#F8F7F4] p-6 text-center ${className}`}
      >
        <Camera className="w-7 h-7 text-[#D4AF37] mb-3 opacity-80" aria-hidden="true" />
        <p className="font-editorial text-sm tracking-wide text-[#F8F7F4]/90">{fallbackTitle}</p>
        <p className="text-xs text-[#A1A1AA] mt-1">Royal Candid Studio Archive</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      draggable={false}
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
      onError={() => setHasError(true)}
      className={`protected-media ${className}`}
    />
  );
};
