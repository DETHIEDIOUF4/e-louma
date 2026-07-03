import { useState } from 'react';

export default function ProductImage({ src, alt, variant = 'card' }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className={`product-image product-image--${variant}`}>
      {!loaded && !error && (
        <div className="product-image__skeleton" aria-hidden="true">
          <div className="product-image__shimmer" />
        </div>
      )}
      {error ? (
        <div className="product-image__fallback" role="img" aria-label={alt}>
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="m21 15-5-5L5 21" />
          </svg>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className={loaded ? 'product-image__img product-image__img--loaded' : 'product-image__img'}
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
        />
      )}
    </div>
  );
}
