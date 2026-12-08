'use client';

import { useState } from 'react';

export default function PdfStoreClient({ pdfs, classes }) {
  const [activeClass, setActiveClass] = useState('all');

  const filtered = activeClass === 'all'
    ? pdfs
    : pdfs.filter((p) => p.classSlug === activeClass);

  return (
    <div>
      <div className="filter-tabs">
        <button
          type="button"
          className={`tab-btn ${activeClass === 'all' ? 'active' : ''}`}
          onClick={() => setActiveClass('all')}
        >
          सभी PDFs ({pdfs.length})
        </button>
        {classes.map((cls) => (
          <button
            key={cls.slug}
            type="button"
            className={`tab-btn ${activeClass === cls.slug ? 'active' : ''}`}
            onClick={() => setActiveClass(cls.slug)}
          >
            {cls.name}
          </button>
        ))}
      </div>

      <div className="grid-2">
        {filtered.map((pdf) => (
          <div key={pdf.id} className="pdf-card">
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
                <span className="pill">{pdf.className} • {pdf.subject}</span>
                <span className="pill pill-green">⚡ Instant Download</span>
              </div>
              <h2 style={{ fontSize: '1.08rem', fontWeight: 800, marginBottom: '8px', lineHeight: 1.4 }}>
                {pdf.title}
              </h2>
              <div style={{ fontSize: '0.84rem', color: '#64748b', marginBottom: '12px' }}>
                📄 {pdf.pages}
              </div>
              <ul className="pdf-list">
                {pdf.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>

            <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
              <div className="pdf-price-row">
                <span className="pdf-price">₹{pdf.price}</span>
                <span className="pdf-mrp">₹{pdf.originalPrice}</span>
              </div>
              <a
                href={pdf.buyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                📥 UPI से खरीदें व डाउनलोड करें
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
