'use client';

import { useState } from 'react';

const LETTERS = ['A', 'B', 'C', 'D'];

export default function McqQuiz({ mcqs, chapterTitle, appUrl }) {
  const [selected, setSelected] = useState({});
  const [showAllAnswers, setShowAllAnswers] = useState(false);

  const handleSelect = (qIdx, optIdx) => {
    if (selected[qIdx] !== undefined || showAllAnswers) return;
    setSelected((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  const resetQuiz = () => {
    setSelected({});
    setShowAllAnswers(false);
  };

  const answeredCount = Object.keys(selected).length;
  const correctCount = Object.entries(selected).filter(
    ([qIdx, optIdx]) => mcqs[Number(qIdx)].answerIndex === optIdx
  ).length;
  const wrongCount = answeredCount - correctCount;
  const progressPct = mcqs.length > 0 ? Math.round((answeredCount / mcqs.length) * 100) : 0;

  return (
    <div>
      <div className="quiz-stats">
        <div style={{ flex: '1 1 240px' }}>
          <div className="stat-chips">
            <span>📝 हल किए: {answeredCount}/{mcqs.length}</span>
            <span style={{ color: '#6ee7b7' }}>✓ सही: {correctCount}</span>
            <span style={{ color: '#fca5a5' }}>✗ गलत: {wrongCount}</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            type="button"
            className="btn btn-amber btn-sm"
            onClick={() => setShowAllAnswers((prev) => !prev)}
          >
            {showAllAnswers ? 'उत्तर छुपाएँ' : 'सभी उत्तर देखें'}
          </button>
          <button type="button" className="btn btn-outline btn-sm" onClick={resetQuiz}>
            Reset
          </button>
        </div>
      </div>

      {mcqs.map((item, qIdx) => {
        const userChoice = selected[qIdx];
        const isRevealed = userChoice !== undefined || showAllAnswers;

        return (
          <div key={qIdx}>
            <div className="mcq-card">
              <div className="mcq-q">
                प्रश्न {qIdx + 1}. {item.q}
              </div>
              <div className="mcq-options">
                {item.options.map((opt, optIdx) => {
                  let cls = 'mcq-opt';
                  if (isRevealed) {
                    if (optIdx === item.answerIndex) {
                      cls += ' correct';
                    } else if (userChoice === optIdx && optIdx !== item.answerIndex) {
                      cls += ' wrong';
                    }
                  }
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      className={cls}
                      disabled={isRevealed}
                      onClick={() => handleSelect(qIdx, optIdx)}
                    >
                      <span className="opt-letter">({LETTERS[optIdx]})</span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {isRevealed && (
                <div className="mcq-exp">
                  <strong>सही उत्तर: ({LETTERS[item.answerIndex]})</strong> — {item.explanation}
                </div>
              )}
            </div>

            {qIdx === 4 && mcqs.length > 5 && (
              <div className="mid-cta">
                <div>
                  <div style={{ fontWeight: 800, color: '#1e1b4b', fontSize: '0.98rem' }}>
                    🎯 इस अध्याय की Free Video Class और Daily 9 PM Honour Board Test चाहिए?
                  </div>
                  <div style={{ fontSize: '0.86rem', color: '#334155' }}>
                    Vikas Sir Ki Class App पर लाइव क्लास, क्विज़ रैंकिंग और पूरा कोर्स उपलब्ध है।
                  </div>
                </div>
                <a href={appUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                  📱 App खोलें
                </a>
              </div>
            )}
          </div>
        );
      })}

      {answeredCount === mcqs.length && mcqs.length > 0 && (
        <div
          className="card"
          style={{
            background: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
            borderColor: '#6ee7b7',
            textAlign: 'center',
            marginTop: '18px',
          }}
        >
          <div style={{ fontSize: '1.22rem', fontWeight: 800, color: '#065f46' }}>
            🎉 शाबाश! आपका स्कोर: {correctCount} / {mcqs.length}
          </div>
          <p style={{ fontSize: '0.92rem', color: '#047857', margin: '6px 0 14px' }}>
            {chapterTitle} का अभ्यास पूरा हुआ। Daily 9:00 PM Honour Board में अपना नाम लाने के लिए App पर रोज़ क्विज़ दें!
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-outline btn-sm" onClick={resetQuiz}>
              फिर से अभ्यास करें
            </button>
            <a href={appUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
              Vikas Sir Ki Class App खोलें
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
