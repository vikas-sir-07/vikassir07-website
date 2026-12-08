'use client';

import { useState } from 'react';

export default function StickyAppBanner({ text, appUrl, buttonText }) {
  const [hidden, setHidden] = useState(false);

  if (hidden) return null;

  return (
    <div className="sticky-app-bar" role="region" aria-label="Vikas Sir Ki Class App">
      <div className="sticky-inner">
        <div className="sticky-text">
          📱 {text}
        </div>
        <div className="sticky-actions">
          <a
            href={appUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-amber btn-sm"
          >
            {buttonText}
          </a>
          <button
            type="button"
            className="close-bar"
            onClick={() => setHidden(true)}
            aria-label="Close banner"
          >
            ×
          </button>
        </div>
      </div>
    </div>
  );
}
