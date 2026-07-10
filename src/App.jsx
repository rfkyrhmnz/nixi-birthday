import { useState } from 'react';
import SparkleCanvas from './components/SparkleCanvas';
import LoadingScreen from './components/LoadingScreen';
import PinScreen from './components/PinScreen';
import GiftScreen from './components/GiftScreen';
import WishesScreen from './components/WishesScreen';
import LaunchTimer from './components/LaunchTimer';

function App() {
  const [screen, setScreen] = useState('LOADING');
  const [transitionActive, setTransitionActive] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  // Target birthday unlock: July 12 at 00:00 (local)
  const targetDate = new Date(2026, 6, 12, 0, 0, 0);

  // If still before target and not explicitly unlocked, show countdown overlay only
  if (!unlocked && new Date() < targetDate) {
    return <LaunchTimer targetDate={targetDate} onUnlock={() => setUnlocked(true)} />;
  }

  const handleStartTransition = () => {
    setTransitionActive(true);
    
    // Switch to Wishes screen when the blinding flash is solid white
    setTimeout(() => {
      setScreen('WISHES');
      setTransitionActive(false);
    }, 1400); // 1.4s of expansion
  };

  return (
    <>
      {/* Interactive background particle effect */}
      <SparkleCanvas />

      {/* Global Cinematic transition flash (outside container transforms) */}
      <div className={`transition-flash ${transitionActive ? 'active' : ''}`}>
        <div className="flare-core" />
        <div className="flare-beam beam-1" />
        <div className="flare-beam beam-2" />
        <div className="flare-beam beam-3" />
        <div className="flare-beam beam-4" />
        <div className="flare-wash" />
      </div>

      {/* Main app viewport container */}
      <main className="screen-container">
        {screen === 'LOADING' && (
          <LoadingScreen onComplete={() => setScreen('PIN')} />
        )}
        
        {screen === 'PIN' && (
          <PinScreen onSuccess={() => setScreen('GIFT')} />
        )}
        
        {screen === 'GIFT' && (
          <GiftScreen onOpenComplete={handleStartTransition} />
        )}
        
        {screen === 'WISHES' && (
          <WishesScreen />
        )}
      </main>
    </>
  );
}

export default App;
