'use client';

import { useEffect, useState } from 'react';

export default function ExamCountdown({ title, targetDate, endDateLabel }) {
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    const target = new Date(targetDate).getTime();
    const update = () => {
      const now = Date.now();
      const diff = Math.max(0, target - now);
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      setTimeLeft({ days, hours, mins });
    };
    update();
    const timer = setInterval(update, 60000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="countdown-bar">
      <div>
        <div style={{ fontWeight: 800, color: '#92400e', fontSize: '1rem' }}>
          ⏳ {title}
        </div>
        <div style={{ fontSize: '0.86rem', color: '#78350f' }}>
          रोज़ 1 चैप्टर का MCQ अभ्यास करें — अंतिम परीक्षा: <strong>{endDateLabel}</strong>
        </div>
      </div>
      <div className="countdown-boxes">
        <div className="cd-box">
          <div className="cd-num">{timeLeft ? timeLeft.days : '--'}</div>
          <div className="cd-label">दिन</div>
        </div>
        <div className="cd-box">
          <div className="cd-num">{timeLeft ? timeLeft.hours : '--'}</div>
          <div className="cd-label">घंटे</div>
        </div>
        <div className="cd-box">
          <div className="cd-num">{timeLeft ? timeLeft.mins : '--'}</div>
          <div className="cd-label">मिनट</div>
        </div>
      </div>
    </div>
  );
}
