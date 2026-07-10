import { useState } from 'react';
import { audio } from '../utils/audio';

export default function GiftScreen({ onOpenComplete }) {
  const [isOpened, setIsOpened] = useState(false);

  const handleOpenGift = () => {
    if (isOpened) return;
    setIsOpened(true);
    audio.playMagicSplash();
    setTimeout(() => {
      onOpenComplete();
    }, 500);
  };

  return (
    <div className="gift-screen-wrapper">
      <p className="gift-script-title">A Gift for You, Nixie 🎁</p>
      <p className="gift-hint-text">tap to open</p>

      <div
        className={`gift-container ${isOpened ? 'opened' : ''}`}
        onClick={handleOpenGift}
      >
        <div className="gift-box">
          <div className="gift-bow-left" />
          <div className="gift-bow-right" />
          <div className="gift-lid" />
          <div className="gift-box-body" />
          <div className="gift-ribbon" />
          <div className="gift-sparkles">
            <span className="gift-sparkle sparkle-1">✦</span>
            <span className="gift-sparkle sparkle-2">✧</span>
            <span className="gift-sparkle sparkle-3">✦</span>
          </div>
        </div>
        <div className="gift-glow-effect" />
      </div>
    </div>
  );
}
