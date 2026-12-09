'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function PromoBanner({ slides, appUrl }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!slides || slides.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [slides]);

  if (!slides || slides.length === 0) return null;
  const current = slides[index];
  const resolvedUrl = current.ctaUrl === 'APP_URL' ? appUrl : current.ctaUrl;
  const isExternal = resolvedUrl.startsWith('http');

  return (
    <div className="promo-strip" style={{ background: current.bg }}>
      <div className="container promo-inner">
        <div className="promo-content">
          <span className="promo-badge">{current.badge}</span>
          <span className="promo-text">{current.text}</span>
        </div>
        <div className="promo-actions">
          {isExternal ? (
            <a href={resolvedUrl} target="_blank" rel="noopener noreferrer" className="promo-cta">
              {current.ctaText} →
            </a>
          ) : (
            <Link href={resolvedUrl} className="promo-cta">
              {current.ctaText} →
            </Link>
          )}
          <div className="promo-dots" aria-label="Promo slides">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`promo-dot ${i === index ? 'active' : ''}`}
                onClick={() => setIndex(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
