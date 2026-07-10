import { useState, useRef, useEffect } from 'react';
import { CONFIG } from '../config';
import { audio } from '../utils/audio';

function EqBars() {
  return (
    <div className="sp-eq" aria-label="Playing">
      <span className="sp-eq-bar" style={{ '--delay': '0s' }} />
      <span className="sp-eq-bar" style={{ '--delay': '0.2s' }} />
      <span className="sp-eq-bar" style={{ '--delay': '0.4s' }} />
      <span className="sp-eq-bar" style={{ '--delay': '0.1s' }} />
    </div>
  );
}

function formatTime(sec) {
  if (!isFinite(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export default function SpotifyPlayer() {
  const songs = CONFIG.favSongs;
  const [activeId, setActiveId] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);  // 0-1
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);
  const rafRef = useRef(null);

  const activeSong = songs.find((s) => s.id === activeId) || null;

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const tick = () => {
    const el = audioRef.current;
    if (!el) return;
    setCurrentTime(el.currentTime);
    setDuration(el.duration || 0);
    setProgress(el.duration ? el.currentTime / el.duration : 0);
    rafRef.current = requestAnimationFrame(tick);
  };

  const playSong = (song) => {
    const el = audioRef.current;
    if (!el) return;

    // Stop ambient background music when song starts
    if (audio.isPlaying) {
      audio.stopBackgroundMusic();
    }

    if (activeId === song.id && isPlaying) {
      // Pause current
      el.pause();
      setIsPlaying(false);
      cancelAnimationFrame(rafRef.current);
    } else if (activeId === song.id && !isPlaying) {
      // Resume
      el.play().catch(() => {});
      setIsPlaying(true);
      rafRef.current = requestAnimationFrame(tick);
    } else {
      // New song
      el.pause();
      el.src = song.src;
      el.load();
      el.play().catch(() => {});
      setActiveId(song.id);
      setIsPlaying(true);
      setProgress(0);
      setCurrentTime(0);
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(tick);
    }
  };

  const handleScrub = (e) => {
    const el = audioRef.current;
    if (!el || !el.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    el.currentTime = ratio * el.duration;
    setProgress(ratio);
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setProgress(0);
    setCurrentTime(0);
    cancelAnimationFrame(rafRef.current);
  };

  const clearSong = () => {
    const el = audioRef.current;
    if (!el) return;
    el.pause();
    el.currentTime = 0;
    setIsPlaying(false);
    setActiveId(null);
    setProgress(0);
    setCurrentTime(0);
    cancelAnimationFrame(rafRef.current);
  };

  return (
    <div className="sp-section">
      <p className="sp-label">
        <span className="sp-logo">
          {activeSong ? (
            <span className="sp-song-logo" style={{ background: activeSong.coverGradient }}>
              {activeSong.coverImage ? (
                <img className="sp-cover-image" src={activeSong.coverImage} alt={`${activeSong.title} cover`} />
              ) : (
                activeSong.cover
              )}
            </span>
          ) : (
            <svg viewBox="0 0 24 24" width="20" height="20" fill="#1DB954">
              <path d="M12 0C5.372 0 0 5.373 0 12s5.372 12 12 12 12-5.373 12-12S18.628 0 12 0zm5.441 17.31a.748.748 0 0 1-1.03.25c-2.82-1.725-6.37-2.115-10.55-1.16a.748.748 0 0 1-.33-1.46c4.574-1.044 8.5-.594 11.66 1.34a.748.748 0 0 1 .25 1.03zm1.45-3.225a.936.936 0 0 1-1.288.308c-3.225-1.983-8.143-2.558-11.956-1.4a.937.937 0 0 1-.577-1.787c4.363-1.325 9.788-.683 13.513 1.59a.937.937 0 0 1 .308 1.289zm.124-3.357c-3.868-2.297-10.248-2.509-13.942-1.388a1.123 1.123 0 1 1-.651-2.149c4.242-1.287 11.29-1.039 15.742 1.606a1.124 1.124 0 0 1-1.149 1.931z"/>
            </svg>
          )}
        </span>
        {activeSong ? `${activeSong.title}` : 'Favorite Songs'}
      </p>

      <div className="sp-container">
        {/* Now-playing big card */}
        {activeSong && (
          <div className="sp-now-playing">
            <div
              className="sp-now-cover"
              style={{ background: activeSong.coverGradient }}
            >
              {activeSong.coverImage ? (
                <img className="sp-cover-image" src={activeSong.coverImage} alt={`${activeSong.title} cover`} />
              ) : (
                <span className="sp-now-cover-emoji">{activeSong.cover}</span>
              )}
              {isPlaying && <div className="sp-now-pulse" />}
            </div>
            <div className="sp-now-info">
              <div className="sp-now-meta">
                <div>
                  <p className="sp-now-title">{activeSong.title}</p>
                  <p className="sp-now-artist">{activeSong.artist}</p>
                </div>
                <button type="button" className="sp-clear-btn" onClick={clearSong}>
                  Close
                </button>
              </div>
            </div>
            {/* Progress bar */}
            <div className="sp-progress-wrap" onClick={handleScrub}>
              <div className="sp-progress-bg">
                <div
                  className="sp-progress-fill"
                  style={{ width: `${progress * 100}%` }}
                />
                <div
                  className="sp-progress-thumb"
                  style={{ left: `${progress * 100}%` }}
                />
              </div>
              <div className="sp-progress-times">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>
          </div>
        )}

        {/* Track list */}
        <div className="sp-tracklist">
          {songs.map((song, idx) => {
            const isActive = activeId === song.id;
            const playing = isActive && isPlaying;
            return (
              <div
                key={song.id}
                className={`sp-track ${isActive ? 'sp-track-active' : ''}`}
                onClick={() => playSong(song)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && playSong(song)}
                aria-label={`${playing ? 'Pause' : 'Play'} ${song.title}`}
              >
                {/* Track number / EQ bars */}
                <div className="sp-track-num">
                  {playing ? <EqBars /> : (
                    <span className={`sp-track-index ${isActive ? 'sp-index-active' : ''}`}>
                      {idx + 1}
                    </span>
                  )}
                </div>

                {/* Album art */}
                <div
                  className="sp-track-cover"
                  style={{ background: song.coverGradient }}
                >
                  {song.coverImage ? (
                    <img className="sp-cover-image" src={song.coverImage} alt={`${song.title} cover`} />
                  ) : (
                    <span className="sp-track-cover-emoji">{song.cover}</span>
                  )}
                </div>

                {/* Song info */}
                <div className="sp-track-info">
                  <p className={`sp-track-title ${isActive ? 'sp-track-title-active' : ''}`}>
                    {song.title}
                  </p>
                  <p className="sp-track-artist">{song.artist}</p>
                </div>

                {/* Play icon */}
                <div className="sp-track-action">
                  {playing ? (
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="#1DB954">
                      <rect x="6" y="4" width="4" height="16" rx="1"/>
                      <rect x="14" y="4" width="4" height="16" rx="1"/>
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" width="18" height="18"
                      fill={isActive ? '#1DB954' : 'currentColor'}
                      style={{ opacity: isActive ? 1 : 0.5 }}
                    >
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="sp-appreciation">
          <p className="sp-appreciation-title">
            <span className="sp-appreciation-icon">✨</span>
            {CONFIG.appreciation.title}
            <span className="sp-appreciation-icon">✨</span>
          </p>
          <div className="sp-appreciation-text">
            {CONFIG.appreciation.content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="sp-appreciation-paragraph">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Hidden audio element */}
      <audio ref={audioRef} onEnded={handleEnded} preload="none" />
    </div>
  );
}
