import React, { useState, useEffect } from 'react';
import { playLevelUpSound } from '../utils/audio';

const XPBar = ({ xp }) => {
  const calculateLevel = (xp) => Math.floor(Math.sqrt(xp / 100)) + 1;
  const level = calculateLevel(xp);
  const xpForCurrentLevel = ((level - 1) * (level - 1)) * 100;
  const xpForNextLevel = (level * level) * 100;
  const progressInLevel = xp - xpForCurrentLevel;
  const totalInLevel = xpForNextLevel - xpForCurrentLevel;
  const progressPercentage = (progressInLevel / totalInLevel) * 100;

  const [lastLevel, setLastLevel] = useState(level);
  const [showOverlay, setShowOverlay] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (level > lastLevel) {
      setShowOverlay(true);
      playLevelUpSound();
      setLastLevel(level);
    } else if (level < lastLevel) {
      setLastLevel(level);
    }
  }, [level, lastLevel]);

  const handleDismiss = () => {
    setIsClosing(true);
    setTimeout(() => {
      setShowOverlay(false);
      setIsClosing(false);
    }, 400);
  };

  useEffect(() => {
    if (showOverlay) {
      const timer = setTimeout(() => {
        handleDismiss();
      }, 4500);
      return () => clearTimeout(timer);
    }
  }, [showOverlay]);

  const getRankName = (level) => {
    if (level < 5) return 'Kitty Novice';
    if (level < 10) return 'Pink Dreamer';
    if (level < 20) return 'Bow Collector';
    if (level < 50) return 'Sanrio Master';
    return 'Goddess of Cuteness';
  };

  const animationsStyles = `
    @keyframes kittyIntro {
      0% { transform: scale(0.3) rotate(-10deg); opacity: 0; }
      70% { transform: scale(1.1) rotate(3deg); }
      100% { transform: scale(1) rotate(0deg); opacity: 1; }
    }
    @keyframes kittyOutro {
      0% { transform: scale(1) translateY(0); opacity: 1; }
      100% { transform: scale(0.5) translateY(200px); opacity: 0; }
    }
    @keyframes bounceText {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }
    @keyframes heartFloat {
      0% { transform: translateY(0) scale(0.8) rotate(0deg); opacity: 0; }
      50% { opacity: 0.8; }
      100% { transform: translateY(-120px) scale(1.2) rotate(15deg); opacity: 0; }
    }
    @keyframes bowRotate {
      0%, 100% { transform: rotate(-5deg); }
      50% { transform: rotate(5deg); }
    }
  `;

  return (
    <div className="pixel-card xp-bar-panel" style={{ width: '100%', maxWidth: '800px', margin: '0 auto 30px', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <style>{animationsStyles}</style>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: '0.8rem', margin: 0 }}>Level {level} - {getRankName(level)}</h2>
        <span style={{ fontSize: '1rem', fontWeight: 'bold' }}>{xp} XP</span>
      </div>
      <div style={{ height: 30, width: '100%', background: '#000', border: 'var(--pixel-border)', position: 'relative', boxShadow: 'inset 4px 4px 0px rgba(0,0,0,0.5)' }}>
        <div style={{ width: `${progressPercentage}%`, height: '100%', background: 'linear-gradient(90deg, #ff79c6, #ffb7c5)', transition: 'width 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}></div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', opacity: 0.8 }}>
        <span>{xpForCurrentLevel} XP</span>
        <span>{xpForNextLevel} XP</span>
      </div>

      {showOverlay && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(0,0,0,0.75)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 9999
        }}>
          <div className="pixel-card" style={{
            background: '#fff0f3',
            width: '90%',
            maxWidth: '420px',
            border: '4px solid #000',
            borderRadius: 0,
            padding: '30px 20px',
            textAlign: 'center',
            position: 'relative',
            animation: isClosing ? 'kittyOutro 0.4s ease-in forwards' : 'kittyIntro 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
            boxShadow: '8px 8px 0px #ff79c6'
          }}>
            {/* Floating retro items */}
            <div style={{ position: 'absolute', top: 10, left: 20, fontSize: '1.5rem', animation: 'heartFloat 2s infinite ease-in-out' }}>❤️</div>
            <div style={{ position: 'absolute', top: 15, right: 30, fontSize: '1.5rem', animation: 'heartFloat 2.5s infinite ease-in-out', animationDelay: '0.3s' }}>🎀</div>
            <div style={{ position: 'absolute', bottom: 20, left: 40, fontSize: '1.5rem', animation: 'heartFloat 1.8s infinite ease-in-out', animationDelay: '0.6s' }}>⭐</div>
            <div style={{ position: 'absolute', bottom: 30, right: 20, fontSize: '1.5rem', animation: 'heartFloat 2.2s infinite ease-in-out', animationDelay: '0.1s' }}>🌸</div>

            {/* Main Bow Ribbon Header */}
            <div style={{ fontSize: '3.5rem', animation: 'bowRotate 1s infinite ease-in-out', display: 'inline-block', marginBottom: 10 }}>🎀</div>

            {/* Level Up Title */}
            <h1 style={{
              fontSize: '1.8rem',
              color: '#ff4d6d',
              margin: '0 0 15px 0',
              fontFamily: 'var(--font-heading)',
              animation: 'bounceText 1.5s infinite ease-in-out',
              textShadow: '2px 2px 0px #000'
            }}>LEVEL UP!</h1>

            {/* Cute kitty text art */}
            <div style={{
              fontSize: '1.3rem',
              fontFamily: 'var(--font-body)',
              background: '#fff',
              border: 'var(--pixel-border)',
              padding: '10px',
              marginBottom: 20,
              boxShadow: '4px 4px 0px rgba(0,0,0,0.05)'
            }}>
              <span>ฅ(•ㅅ•)ฅ</span>
              <div style={{ marginTop: 5, fontSize: '0.9rem', color: '#ff79c6' }}>“Amazing job!”</div>
            </div>

            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1.4rem',
              margin: '0 0 10px 0',
              color: '#4a4a4a'
            }}>
              You reached <strong style={{ color: '#ff4d6d', fontSize: '1.6rem' }}>Level {level}</strong>!
            </p>

            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1.2rem',
              margin: '0 0 25px 0',
              color: '#6a6a6a'
            }}>
              New Rank: <strong style={{ color: '#8be9fd', textShadow: '1px 1px 0px #000' }}>{getRankName(level)}</strong>
            </p>

            <button onClick={handleDismiss} style={{
              background: '#ffb7c5',
              color: '#000',
              border: 'var(--pixel-border)',
              fontFamily: 'var(--font-heading)',
              fontSize: '0.8rem',
              padding: '10px 30px',
              boxShadow: '4px 4px 0px #000',
              cursor: 'pointer'
            }}>
              YAY! 🎀
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default XPBar;
