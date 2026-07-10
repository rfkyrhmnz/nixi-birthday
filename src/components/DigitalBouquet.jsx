import { useState, useRef } from 'react';
import { CONFIG } from '../config';
import { audio } from '../utils/audio';

// Petals for each flower type
const PETAL_CONFIGS = {
  sunflower: { petals: 16, innerR: 18, outerR: 34, petalW: 12 },
  rose:      { petals: 8,  innerR: 14, outerR: 28, petalW: 16 },
  tulip:     { petals: 6,  innerR: 12, outerR: 26, petalW: 18 },
  daisy:     { petals: 12, innerR: 10, outerR: 26, petalW: 9  },
  cherry:    { petals: 10, innerR: 11, outerR: 25, petalW: 11 },
};

function buildPetalPath(length, width, curve = 0.8, squish = 1) {
  const tip = length;
  const side = width * 0.5 * squish;
  const bend = length * 0.2 * curve;

  return `
    M 0 0
    C ${side * 0.3} -${bend}
      ${side * 0.9} -${tip * 0.8}
      0 -${tip}
    C -${side * 0.9} -${tip * 0.8}
      -${side * 0.3} -${bend}
      0 0
    Z
  `;
}

function FlowerSVG({ flower, bloomed }) {
  const cfg = PETAL_CONFIGS[flower.id] || PETAL_CONFIGS.daisy;
  const { petals, innerR, outerR, petalW } = cfg;
  const size = 80;
  const cx = size / 2;
  const cy = size / 2;
  const scale = bloomed ? 1.25 : 1;

  const petalShape = {
    sunflower: { length: outerR * 0.95, width: petalW * 1.15, curve: 0.95, squish: 1.05 },
    rose: { length: outerR * 0.9, width: petalW * 1.2, curve: 0.7, squish: 0.8 },
    tulip: { length: outerR * 1.05, width: petalW * 0.95, curve: 1.2, squish: 0.7 },
    daisy: { length: outerR * 0.85, width: petalW * 0.95, curve: 0.85, squish: 0.9 },
    cherry: { length: outerR * 0.9, width: petalW * 0.95, curve: 0.82, squish: 0.85 },
  }[flower.id] || { length: outerR * 0.85, width: petalW * 0.95, curve: 0.85, squish: 0.9 };

  const kind = flower.id;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{
        transform: `scale(${scale})`,
        transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        filter: bloomed ? `drop-shadow(0 0 10px ${flower.glow})` : 'none',
        overflow: 'visible',
      }}
    >
      <ellipse
        cx={cx}
        cy={cy + outerR * 0.64}
        rx={outerR * 0.72}
        ry={outerR * 0.2}
        fill="rgba(0,0,0,0.12)"
      />

      <g opacity={bloomed ? 0.98 : 0.9}>
        {kind === 'tulip' ? (
          <>
            {[0, 1, 2].map((layer) => {
              const baseAngle = layer === 0 ? -16 : layer === 1 ? 0 : 16;
              return (
                <g key={layer} transform={`translate(${cx} ${cy - 2}) rotate(${baseAngle})`}>
                  <path
                    d={buildPetalPath(outerR * 0.95, petalW * 1.15, 1.05, 0.85)}
                    fill={layer === 1 ? flower.color : '#f6a8bb'}
                    opacity={bloomed ? 0.94 : 0.8}
                  />
                </g>
              );
            })}
            <path
              d="M 0 0 C 5 -10 5 -24 0 -34 C -5 -24 -5 -10 0 0 Z"
              fill="#f7b7c5"
              transform={`translate(${cx} ${cy + 6})`}
            />
          </>
        ) : kind === 'rose' ? (
          <>
            {Array.from({ length: 8 }).map((_, i) => {
              const angle = (360 / 8) * i - 16;
              const rad = (angle * Math.PI) / 180;
              const px = cx + Math.cos(rad) * ((innerR + outerR) * 0.3);
              const py = cy + Math.sin(rad) * ((innerR + outerR) * 0.3);
              return (
                <g key={i} transform={`translate(${px} ${py}) rotate(${angle + 24})`}>
                  <path
                    d={buildPetalPath(outerR * 0.78, petalW * 1.18, 0.7, 0.92)}
                    fill={i % 2 === 0 ? '#ff5d7a' : '#ff3b63'}
                    opacity={0.92}
                  />
                </g>
              );
            })}
            {Array.from({ length: 6 }).map((_, i) => {
              const angle = (360 / 6) * i + 12;
              const rad = (angle * Math.PI) / 180;
              const px = cx + Math.cos(rad) * ((innerR + outerR) * 0.18);
              const py = cy + Math.sin(rad) * ((innerR + outerR) * 0.18);
              return (
                <g key={`inner-${i}`} transform={`translate(${px} ${py}) rotate(${angle})`}>
                  <path
                    d={buildPetalPath(outerR * 0.5, petalW * 0.8, 0.62, 0.82)}
                    fill="#ff8aa5"
                    opacity={0.8}
                  />
                </g>
              );
            })}
          </>
        ) : kind === 'daisy' ? (
          <>
            {Array.from({ length: 16 }).map((_, i) => {
              const angle = (360 / 16) * i;
              const rad = (angle * Math.PI) / 180;
              const px = cx + Math.cos(rad) * ((innerR + outerR) * 0.42);
              const py = cy + Math.sin(rad) * ((innerR + outerR) * 0.42);
              return (
                <g key={i} transform={`translate(${px} ${py}) rotate(${angle + 90})`}>
                  <path
                    d={buildPetalPath(outerR * 0.66, petalW * 1.1, 0.8, 0.8)}
                    fill={i % 2 === 0 ? '#fffef2' : '#ffffff'}
                    opacity={0.95}
                  />
                </g>
              );
            })}
          </>
        ) : kind === 'cherry' ? (
          <>
            {Array.from({ length: 6 }).map((_, i) => {
              const angle = (360 / 6) * i + 18;
              const rad = (angle * Math.PI) / 180;
              const px = cx + Math.cos(rad) * ((innerR + outerR) * 0.33);
              const py = cy + Math.sin(rad) * ((innerR + outerR) * 0.33);
              return (
                <g key={i} transform={`translate(${px} ${py}) rotate(${angle + 25})`}>
                  <path
                    d={buildPetalPath(outerR * 0.7, petalW * 1.05, 0.65, 0.75)}
                    fill={i % 2 === 0 ? '#ffb7c5' : '#ffa3b6'}
                    opacity={0.95}
                  />
                </g>
              );
            })}
          </>
        ) : (
          Array.from({ length: petals }).map((_, i) => {
            const angle = (360 / petals) * i + (kind === 'rose' ? 12 : 0);
            const rad = (angle * Math.PI) / 180;
            const px = cx + Math.cos(rad) * ((innerR + outerR) * 0.48);
            const py = cy + Math.sin(rad) * ((innerR + outerR) * 0.48);

            const fill = kind === 'sunflower'
              ? (i % 2 === 0 ? '#FFD166' : '#FFB703')
              : kind === 'rose'
                ? (i % 2 === 0 ? '#ff7aa2' : '#ff4d79')
                : kind === 'tulip'
                  ? (i % 2 === 0 ? flower.color : '#f7b7c5')
                  : (i % 2 === 0 ? flower.color : '#ffffff');

            return (
              <g key={i} transform={`translate(${px} ${py}) rotate(${angle + (kind === 'tulip' ? -10 : 0)})`}>
                <path
                  d={buildPetalPath(petalShape.length, petalShape.width, petalShape.curve, petalShape.squish)}
                  fill={fill}
                  opacity={bloomed ? 0.95 : 0.82}
                  style={{ transition: 'all 0.3s ease' }}
                />
                <path
                  d={buildPetalPath(petalShape.length * 0.62, petalShape.width * 0.48, petalShape.curve * 0.9, petalShape.squish * 0.92)}
                  fill="rgba(255,255,255,0.22)"
                  transform={`translate(-2 -${petalShape.length * 0.36})`}
                />
              </g>
            );
          })
        )}
      </g>

      <circle
        cx={cx}
        cy={cy}
        r={innerR * 0.82}
        fill={kind === 'sunflower' ? '#4a2c00' : kind === 'rose' ? '#8b3f5b' : kind === 'daisy' ? '#f2bf27' : kind === 'cherry' ? '#f4c1d0' : '#fff2c2'}
        opacity={0.95}
      />
      <circle
        cx={cx - innerR * 0.24}
        cy={cy - innerR * 0.24}
        r={innerR * 0.2}
        fill="rgba(255,255,255,0.35)"
      />
      <ellipse
        cx={cx + 4}
        cy={cy + 2}
        rx={innerR * 0.6}
        ry={innerR * 0.28}
        fill="rgba(255,255,255,0.16)"
      />
      {bloomed &&
        [0, 72, 144, 216, 288].map((deg, i) => {
          const r = outerR + 10;
          const rad = ((deg + 18) * Math.PI) / 180;
          return (
            <text
              key={i}
              x={cx + Math.cos(rad) * r - 5}
              y={cy + Math.sin(rad) * r + 5}
              fontSize="10"
              style={{ animation: `sparkleOut 0.6s ease ${i * 0.06}s both` }}
            >
              ✦
            </text>
          );
        })}
    </svg>
  );
}

// Flower positions along the stems
const FLOWER_POSITIONS = [
  { x: 160, y: 60,  stemEnd: { x: 160, y: 200 } },
  { x: 100, y: 90,  stemEnd: { x: 130, y: 205 } },
  { x: 220, y: 80,  stemEnd: { x: 195, y: 205 } },
  { x: 70,  y: 130, stemEnd: { x: 115, y: 210 } },
  { x: 250, y: 110, stemEnd: { x: 210, y: 210 } },
];

export default function DigitalBouquet() {
  const flowers = CONFIG.bouquet;
  const [bloomedId, setBloomedId] = useState(null);
  const [popup, setPopup] = useState(null); // { flower, x, y }
  const [ripples, setRipples] = useState([]);
  const rippleId = useRef(0);

  const handleFlowerClick = (flower, posX, posY) => {
    // Bloom animation
    setBloomedId(flower.id);
    setTimeout(() => setBloomedId(null), 800);

    // Ripple effect
    const id = ++rippleId.current;
    setRipples((prev) => [...prev, { id, x: posX, y: posY }]);
    setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 700);

    // Chime sound
    audio.init();
    if (audio.ctx) {
      const t = audio.ctx.currentTime;
      audio.playChimeNode(659.25, t, 0.5, 'triangle');
      audio.playChimeNode(783.99, t + 0.06, 0.4, 'sine');
      audio.playChimeNode(1046.5, t + 0.12, 0.35, 'sine');
    }

    // Popup
    setPopup({ flower, x: posX, y: posY });
  };

  const closePopup = () => setPopup(null);

  return (
    <div className="bouquet-section">
      <p className="bouquet-label">🌿 Buket Digital Untukmu 🌿</p>

      <div className="bouquet-scene-wrapper">
        {/* Ripple overlays */}
        {ripples.map((r) => (
          <div
            key={r.id}
            className="bouquet-ripple"
            style={{ left: r.x, top: r.y }}
          />
        ))}

        {/* SVG scene */}
        <svg
          viewBox="0 0 320 280"
          className="bouquet-svg"
          aria-label="Digital flower bouquet"
        >
          {/* === Vase === */}
          {/* Vase body */}
          <path
            d="M125 230 Q120 240 115 260 Q130 268 160 270 Q190 268 205 260 Q200 240 195 230 Z"
            fill="url(#vaseGradient)"
            stroke="rgba(255,183,197,0.4)"
            strokeWidth="1"
          />
          {/* Vase neck */}
          <rect x="130" y="218" width="60" height="16" rx="4"
            fill="url(#vaseGradient)" stroke="rgba(255,183,197,0.4)" strokeWidth="1"/>
          {/* Vase highlight */}
          <path
            d="M135 225 Q138 245 137 260"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          {/* Vase pattern dots */}
          <circle cx="155" cy="247" r="3" fill="rgba(255,183,197,0.6)"/>
          <circle cx="165" cy="255" r="2" fill="rgba(255,183,197,0.5)"/>
          <circle cx="172" cy="244" r="2.5" fill="rgba(255,183,197,0.5)"/>

          {/* Leaves */}
          <ellipse cx="148" cy="190" rx="18" ry="9" fill="#4CAF50" opacity="0.7"
            transform="rotate(-30 148 190)"/>
          <ellipse cx="172" cy="185" rx="16" ry="8" fill="#66BB6A" opacity="0.6"
            transform="rotate(25 172 185)"/>
          <ellipse cx="130" cy="175" rx="14" ry="7" fill="#4CAF50" opacity="0.6"
            transform="rotate(-45 130 175)"/>
          <ellipse cx="190" cy="180" rx="15" ry="7" fill="#66BB6A" opacity="0.55"
            transform="rotate(40 190 180)"/>

          {/* Stems */}
          {FLOWER_POSITIONS.map((pos, i) => (
            <path
              key={i}
              d={`M ${pos.stemEnd.x} ${pos.stemEnd.y} Q ${(pos.stemEnd.x + pos.x) / 2} ${(pos.stemEnd.y + pos.y) / 2 + 10} ${pos.x} ${pos.y}`}
              stroke="#4CAF50"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              opacity="0.85"
            />
          ))}

          {/* Defs */}
          <defs>
            <radialGradient id="vaseGradient" cx="35%" cy="35%">
              <stop offset="0%" stopColor="#FFB7C5" stopOpacity="0.9"/>
              <stop offset="100%" stopColor="#E04A6E" stopOpacity="0.8"/>
            </radialGradient>
          </defs>

          {/* Flowers as foreignObject (renders JSX SVG inside) */}
          {flowers.map((flower, i) => {
            const pos = FLOWER_POSITIONS[i];
            if (!pos) return null;
            return (
              <foreignObject
                key={flower.id}
                x={pos.x - 40}
                y={pos.y - 40}
                width="80"
                height="80"
                style={{ cursor: 'pointer', overflow: 'visible' }}
                onClick={() => handleFlowerClick(flower, pos.x, pos.y)}
              >
                <div xmlns="http://www.w3.org/1999/xhtml" style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FlowerSVG flower={flower} bloomed={bloomedId === flower.id} />
                </div>
              </foreignObject>
            );
          })}
        </svg>

        {/* Popup Modal */}
        {popup && (
          <div className="bouquet-popup-overlay" onClick={closePopup}>
            <div
              className="bouquet-popup"
              style={{ '--flower-glow': popup.flower.glow, '--flower-color': popup.flower.color }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bouquet-popup-emoji">{popup.flower.emoji}</div>
              <h3 className="bouquet-popup-name">{popup.flower.name}</h3>
              <p className="bouquet-popup-meaning">{popup.flower.meaning}</p>
              <button className="bouquet-popup-close" onClick={closePopup}>✕ Tutup</button>
            </div>
          </div>
        )}
      </div>

      <p className="bouquet-hint">Klik setiap bunga untuk pesan spesial 🌸</p>
    </div>
  );
}
