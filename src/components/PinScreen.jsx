import { useState, useEffect } from 'react';
import { CONFIG } from '../config';

export default function PinScreen({ onSuccess }) {
  const [pin, setPin] = useState([]);
  const [isError, setIsError] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const correctPin = CONFIG.correctPin;

  const handleKeyPress = (num) => {
    if (isError) return;
    if (pin.length < 4) {
      setPin((prev) => [...prev, num]);
    }
  };

  const handleDelete = () => {
    if (isError) return;
    setPin((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    if (isError) return;
    setPin([]);
  };

  useEffect(() => {
    if (pin.length === 4) {
      const enteredCode = pin.join('');
      if (enteredCode === correctPin) {
        setTimeout(() => { onSuccess(); }, 300);
      } else {
        setIsError(true);
        setShowHint(true);
        setTimeout(() => {
          setIsError(false);
          setPin([]);
        }, 800);
      }
    }
  }, [pin, correctPin, onSuccess]);

  return (
    <div className="pin-container">
      <div className="pin-header">
        <p className="pin-script">For You</p>
        <p className="pin-title">enter your secret code</p>
      </div>

      <div className="pin-display-wrapper">
        <div className="pin-dots">
          {[0, 1, 2, 3].map((index) => (
            <div
              key={index}
              className={`pin-dot ${index < pin.length ? 'filled' : ''} ${isError ? 'shaking' : ''}`}
            />
          ))}
        </div>
        <p className={`pin-hint ${showHint ? 'visible' : ''}`}>
          Kode salah — coba lagi
        </p>
      </div>

      <div className="pin-keypad">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
          <button
            key={num}
            type="button"
            className="keypad-btn"
            onClick={() => handleKeyPress(num)}
          >
            {num}
          </button>
        ))}
        <button type="button" className="keypad-btn action" onClick={handleClear}>
          Clear
        </button>
        <button type="button" className="keypad-btn" onClick={() => handleKeyPress(0)}>
          0
        </button>
        <button type="button" className="keypad-btn action" onClick={handleDelete}>
          Del
        </button>
      </div>
    </div>
  );
}
