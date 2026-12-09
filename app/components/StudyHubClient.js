'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';

export default function StudyHubClient({ chapters, classes }) {
  const [selectedClass, setSelectedClass] = useState('all');
  const [selectedSubject, setSelectedSubject] = useState('all');

  const subjects = useMemo(() => {
    const pool = selectedClass === 'all'
      ? chapters
      : chapters.filter((c) => c.classSlug === selectedClass);
    return Array.from(new Set(pool.map((c) => c.subject)));
  }, [chapters, selectedClass]);

  const filtered = useMemo(() => {
    return chapters.filter((c) => {
      if (selectedClass !== 'all' && c.classSlug !== selectedClass) return false;
      if (selectedSubject !== 'all' && c.subject !== selectedSubject) return false;
      return true;
    });
  }, [chapters, selectedClass, selectedSubject]);

  return (
    <div>
      <div className="filter-tabs" style={{ marginBottom: '10px' }}>
        <button
          type="button"
          className={`tab-btn ${selectedClass === 'all' ? 'active' : ''}`}
          onClick={() => {
            setSelectedClass('all');
            setSelectedSubject('all');
          }}
        >
          सभी कक्षाएँ ({chapters.length})
        </button>
        {classes.map((cls) => (
          <button
            key={cls.slug}
            type="button"
            className={`tab-btn ${selectedClass === cls.slug ? 'active' : ''}`}
            onClick={() => {
              setSelectedClass(cls.slug);
              setSelectedSubject('all');
            }}
          >
            {cls.name}
          </button>
        ))}
      </div>

      {subjects.length > 1 && (
        <div className="filter-tabs">
          <button
            type="button"
            className={`tab-btn ${selectedSubject === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedSubject('all')}
          >
            All Subjects
          </button>
          {subjects.map((sub) => (
            <button
              key={sub}
              type="button"
              className={`tab-btn ${selectedSubject === sub ? 'active' : ''}`}
              onClick={() => setSelectedSubject(sub)}
            >
              {sub}
            </button>
          ))}
        </div>
      )}

      <div className="grid-2">
        {filtered.map((ch) => (
          <Link key={ch.slug} href={`/chapter/${ch.slug}`} className="card card-hover">
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
              <span className="pill">{ch.className} • {ch.subject}</span>
              <span className="pill pill-amber">{ch.mcqs.length} MCQs • {ch.saqs.length} SAQs</span>
            </div>
            <h2 style={{ fontSize: '1.05rem', fontWeight: 800, marginBottom: '8px', lineHeight: 1.4 }}>
              {ch.shortTitle}
            </h2>
            <p style={{ fontSize: '0.88rem', color: '#475569', marginBottom: '12px' }}>
              {ch.metaDescription}
            </p>
            <span style={{ fontWeight: 800, fontSize: '0.88rem', color: '#4f46e5' }}>
              अभ्यास शुरू करें →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
