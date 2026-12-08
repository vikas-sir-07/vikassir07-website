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
      <input
        type="text"
        className="search-input"
        placeholder="चैप्टर या विषय खोजें... (जैसे: शीत युद्ध, अंधा युग, Partnership, हड़प्पा)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search chapters and MCQs"
      />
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
