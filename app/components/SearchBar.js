'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';

export default function SearchBar({ chapters }) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return chapters
      .filter((ch) => {
        const hay = `${ch.title} ${ch.shortTitle} ${ch.subject} ${ch.className} ${(ch.keywords || '')}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 8);
  }, [query, chapters]);

  return (
    <div className="search-wrap">
      <div className="search-box">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          className="search-input"
          placeholder="चैप्टर या विषय खोजें... (शीत युद्ध, अंधा युग, हड़प्पा, Partnership)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search chapters and MCQs"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            style={{ background: 'transparent', border: 'none', color: '#64748b', cursor: 'pointer', padding: '0 8px', fontSize: '1.1rem' }}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>

      {query.trim().length > 0 && (
        <div className="search-dropdown">
          {results.length === 0 ? (
            <div className="search-item" style={{ color: '#64748b' }}>
              कोई चैप्टर नहीं मिला — कृपया दूसरा विषय या शब्द लिखें।
            </div>
          ) : (
            results.map((ch) => (
              <Link key={ch.slug} href={`/chapter/${ch.slug}`} className="search-item">
                <div className="search-meta">
                  {ch.className} • {ch.subject} • {ch.mcqs.length} MCQs
                </div>
                <div className="search-title">{ch.shortTitle}</div>
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
}
