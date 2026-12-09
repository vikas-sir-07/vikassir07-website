'use client';

import { useState } from 'react';
import PdfBookCard from './PdfBookCard';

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
          <PdfBookCard key={pdf.id} pdf={pdf} />
        ))}
      </div>
    </div>
  );
}
