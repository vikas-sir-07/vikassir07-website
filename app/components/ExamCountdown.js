'use client';

import { useEffect, useState } from 'react';

export default function ExamCountdown({ targetDate }) {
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
    <div className="countdown-boxes">
      <div className="cd-box">
        <div className="cd-num">{timeLeft ? timeLeft.days : '--'}</div>
        <div className="cd-label">दिन शेष</div>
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
  );
}
