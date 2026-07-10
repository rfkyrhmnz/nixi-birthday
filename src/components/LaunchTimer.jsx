import { useEffect, useState } from 'react';

function pad(n) {
  return String(n).padStart(2, '0');
}

export default function LaunchTimer({ targetDate, onUnlock }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 250);
    return () => clearInterval(t);
  }, []);

  const diffMs = Math.max(0, targetDate - now);

  useEffect(() => {
    if (diffMs <= 0 && typeof onUnlock === 'function') {
      onUnlock();
    }
  }, [diffMs, onUnlock]);

  if (diffMs <= 0) return null;

  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diffMs / (1000 * 60)) % 60);
  const seconds = Math.floor((diffMs / 1000) % 60);

  return (
    <div className="launch-overlay">
      <div className="launch-card launch-card--shine">
        <div className="launch-decor">
          <span className="sparkle s1">✨</span>
          <span className="sparkle s2">🎉</span>
          <span className="sparkle s3">🤍</span>
        </div>

        <div className="launch-grid" role="timer" aria-live="polite">
          <div className="time-block">
            <div className="time-value">{days}</div>
            <div className="time-label">Days</div>
          </div>

          <div className="time-block">
            <div className="time-value">{pad(hours)}</div>
            <div className="time-label">Hours</div>
          </div>

          <div className="time-block">
            <div className="time-value">{pad(minutes)}</div>
            <div className="time-label">Minutes</div>
          </div>

          <div className="time-block">
            <div className="time-value">{pad(seconds)}</div>
            <div className="time-label">Seconds</div>
          </div>
        </div>

        <p className="launch-note">Unlocks on 12 Jul · 00:00</p>
      </div>
    </div>
  );
}
