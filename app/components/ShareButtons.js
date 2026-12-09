'use client';

import { useState } from 'react';

export default function ShareButtons({ title }) {
  const [copied, setCopied] = useState(false);

  const getUrl = () => (typeof window !== 'undefined' ? window.location.href : '');

  const shareWhatsApp = () => {
    const text = encodeURIComponent(`${title}

Free MCQs & VVI Notes yahan padhein:
${getUrl()}`);
    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const shareTelegram = () => {
    const url = encodeURIComponent(getUrl());
    const text = encodeURIComponent(`${title} — Vikas Sir Ki Class`);
    window.open(`https://t.me/share/url?url=${url}&text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(getUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="share-row">
      <button type="button" className="share-btn share-wa" onClick={shareWhatsApp}>
        WhatsApp Share
      </button>
      <button type="button" className="share-btn share-tg" onClick={shareTelegram}>
        Telegram
      </button>
      <button type="button" className="share-btn" onClick={copyLink}>
        {copied ? '✓ Copied!' : 'Copy Link'}
      </button>
    </div>
  );
}
