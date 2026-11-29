'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

export default function LazyImage({
  src,
  alt = '',
  fill = false,
  width,
  height,
  className = '',
  wrapperClassName = '',
  priority = false,
  sizes,
  quality,
  ...props
}) {
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    // If the image already completed before hydration or is cached by browser
    if (imgRef.current && (imgRef.current.complete || imgRef.current.naturalWidth > 0)) {
      setIsLoaded(true);
    }
  }, []);

  const isAbsolute = wrapperClassName.includes('absolute');

  return (
    <div
      className={`${isAbsolute ? 'absolute' : 'relative'} overflow-hidden ${
        fill ? 'w-full h-full' : ''
      } ${wrapperClassName}`}
    >
      {/* Shimmering Skeleton Loader overlay - gracefully fades out when image finishes loading */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 z-10 bg-slate-200/90 overflow-hidden flex items-center justify-center pointer-events-none transition-opacity duration-500 ease-out ${
          isLoaded ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {/* Animated Shimmer Bar */}
        <div className="absolute inset-0 animate-[shimmer_1.6s_infinite] bg-gradient-to-r from-transparent via-white/50 to-transparent pointer-events-none" />
        {/* Subtle logistics pulse watermark */}
        <svg
          className="w-8 h-8 text-slate-400 opacity-60 animate-pulse"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      </div>

      {/* Next.js Optimized Image */}
      <Image
        ref={imgRef}
        src={src}
        alt={alt}
        fill={fill}
        width={!fill ? width : undefined}
        height={!fill ? height : undefined}
        sizes={sizes}
        quality={quality}
        priority={priority}
        loading={priority ? 'eager' : 'lazy'}
        onLoad={() => setIsLoaded(true)}
        className={className}
        {...props}
      />
    </div>
  );
}
