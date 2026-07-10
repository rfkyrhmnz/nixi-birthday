import { useEffect, useState } from 'react';
import { CONFIG } from '../config';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);
  const messages = CONFIG.loadingMessages;

  useEffect(() => {
    const totalDuration = 3800;
    const intervalTime = 40;
    const increment = (100 / totalDuration) * intervalTime;

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return Math.min(100, prev + increment);
      });
    }, intervalTime);

    const messageInterval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, totalDuration / messages.length);

    const completeTimeout = setTimeout(() => {
      onComplete();
    }, totalDuration + 200);

    return () => {
      clearInterval(progressInterval);
      clearInterval(messageInterval);
      clearTimeout(completeTimeout);
    };
  }, [onComplete, messages.length]);

  return (
    <div className="loader-wrapper">
      <div className="loader-monogram">N</div>

      <div>
        <p className="loader-title">Preparing something special…</p>
        <p className="loader-message">{messages[messageIndex]}</p>
      </div>

      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
