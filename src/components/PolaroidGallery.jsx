import { useState } from 'react';
import { CONFIG } from '../config';

const TILTS = [-4, 3, -2];

export default function PolaroidGallery() {
  const photos = CONFIG.polaroids;
  const [hoveredIdx, setHoveredIdx] = useState(null); 

  return (
    <div className="polaroid-section">
      <p className="polaroid-label">📷 How Beautiful You Are</p>
      <div className="polaroid-stack">
        {photos.map((photo, idx) => (
          <div
            key={idx}
            className={`polaroid-card ${hoveredIdx === idx ? 'polaroid-hovered' : ''}`}
            style={{ '--tilt': `${TILTS[idx % TILTS.length]}deg` }}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
          >
            {/* Pin */}
            <div className="polaroid-pin" />
            {/* Photo area */}
            <div className="polaroid-photo-wrap">
              <img
                src={photo.src}
                alt={photo.caption}
                className="polaroid-img"
                draggable={false}
              />
              <div className="polaroid-shimmer" />
            </div>
            {/* Caption */}
            <p className="polaroid-caption">{photo.caption}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
