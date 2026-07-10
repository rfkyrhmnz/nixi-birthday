import { useEffect, useRef } from 'react';
import { CONFIG } from '../config';
import DigitalBouquet from './DigitalBouquet';
import PolaroidGallery from './PolaroidGallery';
import SpotifyPlayer from './SpotifyPlayer';

export default function WishesScreen() {
  const { title, subtitle, letter } = CONFIG.birthdayWish;
  const typedLetter = letter;
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (wrapperRef.current) {
      wrapperRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return (
    <div className="wishes-wrapper" ref={wrapperRef}>
      {/* Cinematic reveal flash */}
      <div className="transition-reveal-flash" />

      {/* Main letter card */}
      <div className="wishes-card" style={{ zIndex: 1 }}>
        <p className="wishes-script-title">{title}</p>
        <p className="wishes-subtitle-main">{subtitle}</p>
        <div className="wishes-divider" />
        <div className="wishes-letter-box">
          <span className="typing-text">{typedLetter}</span>
          {typedLetter.length < letter.length && <span className="typing-cursor" />}
        </div>
      </div>

      {/* Digital Bouquet */}
      <DigitalBouquet />

      {/* Polaroid Gallery */}
      <PolaroidGallery />

      {/* Spotify Player */}
      <SpotifyPlayer />

      {/* Bottom spacer */}
      <div style={{ height: 80 }} />
    </div>
  );
}
