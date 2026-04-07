import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Gift, Heart, Sparkles, Star } from 'lucide-react';
import './App.css';

const quotes = [
  {
    text: "You possess an unyielding strength that inspires everyone around you.",
    author: "To my shining star"
  },
  {
    text: "May your life be filled with endless prosperity, boundless joy, and extraordinary achievements.",
    author: "Wishing you the world"
  },
  {
    text: "A sister like you is a timeless treasure. Your resilience and grace make me so proud to be your sibling.",
    author: "With all my love"
  }
];

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const images = ['img1.jpeg', 'img2.jpeg', 'img3.jpeg', 'img4.jpeg'];

  useEffect(() => {
    if (showContent) {
      const timer = setInterval(() => {
        setCurrentImage((prev) => (prev + 1) % images.length);
      }, 3500);
      return () => clearInterval(timer);
    }
  }, [showContent, images.length]);

  const playHappyBirthday = () => {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    
    // Frequencies for Happy Birthday
    const notes = [
      { f: 261.63, d: 0.5 }, { f: 261.63, d: 0.5 }, { f: 293.66, d: 1 }, { f: 261.63, d: 1 }, { f: 349.23, d: 1 }, { f: 329.63, d: 2 },
      { f: 261.63, d: 0.5 }, { f: 261.63, d: 0.5 }, { f: 293.66, d: 1 }, { f: 261.63, d: 1 }, { f: 392.00, d: 1 }, { f: 349.23, d: 2 },
      { f: 261.63, d: 0.5 }, { f: 261.63, d: 0.5 }, { f: 523.25, d: 1 }, { f: 440.00, d: 1 }, { f: 349.23, d: 1 }, { f: 329.63, d: 1 }, { f: 293.66, d: 2 },
      { f: 466.16, d: 0.5 }, { f: 466.16, d: 0.5 }, { f: 440.00, d: 1 }, { f: 349.23, d: 1 }, { f: 392.00, d: 1 }, { f: 349.23, d: 2 }
    ];
    
    let startTime = audioCtx.currentTime;
    const tempo = 0.45;
    
    notes.forEach(note => {
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      // Triangle wave gives a soft synth/flute sound
      osc.type = 'triangle';
      osc.frequency.value = note.f;
      
      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      osc.start(startTime);
      gainNode.gain.setValueAtTime(0.1, startTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + note.d * tempo - 0.05);
      osc.stop(startTime + note.d * tempo);
      
      startTime += note.d * tempo;
    });
  };

  const handleOpenGift = () => {
    setIsOpen(true);
    playHappyBirthday();
    
    // Trigger confetti explosions
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#FF3366', '#6B46C1', '#F6AD55']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#FF3366', '#6B46C1', '#F6AD55']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    // Show content after initial box animation
    setTimeout(() => {
      setShowContent(true);
    }, 800);
  };

  return (
    <div className="app-container">
      <div className="bg-gradient"></div>
      
      {!showContent ? (
        <motion.div 
          className="flex-center" 
          style={{ height: '100vh', flexDirection: 'column' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.8, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ type: 'spring', bounce: 0.5 }}
            className="text-center"
            style={{ textAlign: 'center', zIndex: 10 }}
          >
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              style={{ padding: '6px 20px', border: '1px solid rgba(255,51,102,0.4)', borderRadius: '30px', display: 'inline-block', marginBottom: '1.5rem', backdropFilter: 'blur(10px)', color: '#FF85A2', fontSize: '0.85rem', letterSpacing: '3px', textTransform: 'uppercase', background: 'rgba(0,0,0,0.3)' }}
            >
              April 8th • A Day to Remember
            </motion.div>

            <h1 style={{ fontSize: '3rem', marginBottom: '1rem', textShadow: '0 4px 20px rgba(255, 51, 102, 0.4)' }}>
              For My Dearest <span className="text-gradient font-script" style={{ fontSize: '4.5rem' }}>Didimoni</span>
            </h1>
            <p style={{ fontSize: '1.2rem', marginBottom: '3rem', color: '#CBD5E0', letterSpacing: '2px', textTransform: 'uppercase' }}>
              A special surprise awaits...
            </p>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{ display: 'flex', justifyContent: 'center' }}
            >
              <button 
                onClick={handleOpenGift}
                className={`btn-primary pulse-glow flex-center`}
                style={{ 
                  width: '180px', height: '180px', borderRadius: '50%', 
                  display: 'flex', flexDirection: 'column', gap: '10px',
                  margin: '0 auto',
                  background: isOpen ? 'transparent' : '',
                  boxShadow: isOpen ? 'none' : ''
                }}
              >
                {!isOpen ? (
                  <>
                    <Gift size={64} className="floating" color="white" />
                    <span style={{ fontSize: '1rem' }}>Click to Claim</span>
                  </>
                ) : (
                  <motion.div
                    initial={{ scale: 1 }}
                    animate={{ scale: [1, 1.5, 0], opacity: [1, 1, 0] }}
                    transition={{ duration: 0.8 }}
                  >
                    <Sparkles size={80} color="#F6AD55" />
                  </motion.div>
                )}
              </button>
            </motion.div>
          </motion.div>
        </motion.div>
      ) : (
        <motion.div 
          className="flex-center"
          style={{ minHeight: '100vh', padding: '2rem', flexDirection: 'column' }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, type: 'spring' }}
        >
          <div className="glass-panel" style={{ maxWidth: '800px', width: '100%', padding: '4rem 3rem', textAlign: 'center', position: 'relative' }}>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: 'spring' }}
              style={{ position: 'absolute', top: '-40px', left: '50%', transform: 'translateX(-50%)', background: 'var(--bg-color)', borderRadius: '50%', padding: '1rem', border: '1px solid var(--glass-border)', zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '80px', height: '80px' }}
            >
              <Heart size={40} color="#FF3366" fill="#FF3366" className="floating-delayed" />
            </motion.div>

            <h1 className="text-gradient" style={{ fontSize: '3.5rem', marginBottom: '1rem', marginTop: '1rem' }}>
              Happy Birthday!
            </h1>
            <h2 className="font-script text-gold" style={{ fontSize: '3.5rem', marginBottom: '3rem', fontWeight: 400 }}>
              My beautiful Didimoni
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginBottom: '3rem' }}>
              {quotes.map((quote, idx) => (
                <motion.div 
                  key={idx}
                  className="quote-card"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + (idx * 0.3) }}
                  style={{ 
                    padding: '2rem', 
                    background: 'rgba(255,255,255,0.03)', 
                    borderRadius: '16px',
                    borderLeft: `4px solid ${idx === 0 ? '#FF3366' : idx === 1 ? '#F6AD55' : '#6B46C1'}`,
                    textAlign: 'left'
                  }}
                >
                  <p style={{ fontSize: '1.3rem', lineHeight: '1.6', fontStyle: 'italic', marginBottom: '1rem', fontWeight: 300 }}>
                    "{quote.text}"
                  </p>
                  <p style={{ fontSize: '0.9rem', color: '#A0AEC0', letterSpacing: '1px', textTransform: 'uppercase' }}>
                    — {quote.author}
                  </p>
                </motion.div>
              ))}
            </div>

            <div style={{ marginTop: '2rem', marginBottom: '3rem', cursor: 'pointer' }} onClick={() => setCurrentImage((prev) => (prev + 1) % images.length)}>
              <h3 style={{ fontFamily: 'Outfit', fontSize: '1.2rem', marginBottom: '1.5rem', letterSpacing: '2px', color: '#F6AD55' }}>PRECIOUS MEMORIES</h3>
              <div style={{ position: 'relative', width: '100%', height: '450px', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.6)', background: '#000' }}>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImage}
                    src={`/${images[currentImage]}`}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1, ease: 'easeInOut' }}
                    style={{ width: '100%', height: '100%', objectFit: 'contain', zIndex: 2, position: 'relative' }}
                    alt="Memory"
                  />
                </AnimatePresence>
                {/* Blurred backdrop for cinematic effect */}
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`bg-${currentImage}`}
                    src={`/${images[currentImage]}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.4 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(20px)', zIndex: 1 }}
                    alt="Background Blur"
                  />
                </AnimatePresence>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '1rem' }}>
                {images.map((_, idx) => (
                  <div key={idx} style={{ width: '8px', height: '8px', borderRadius: '50%', background: currentImage === idx ? '#FF3366' : 'rgba(255,255,255,0.2)', transition: 'background 0.3s ease' }}></div>
                ))}
              </div>
            </div>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.5 }}
              style={{ fontSize: '1.2rem', lineHeight: '1.8', color: '#E2E8F0', marginTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem' }}
            >
              Thank you for always being my pillar of strength. Enjoy your special day to the fullest. I love you very much!
              <br /><br />
              <div style={{ display: 'flex', justifyContent: 'center', gap: '15px' }}>
                <Star size={24} color="#F6AD55" />
                <Star size={24} color="#F6AD55" />
                <Star size={24} color="#F6AD55" />
              </div>
            </motion.p>
          </div>
        </motion.div>
      )}
    </div>
  );
}

export default App;
