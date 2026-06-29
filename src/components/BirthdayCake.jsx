// BirthdayCake.jsx - مع أصوات عند النقر
import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useSoundEffects } from '../hooks/useSound';

const CANDLE_COLORS = ['#FF6B9D', '#FFB347', '#87CEEB', '#98FB98', '#DDA0DD', '#F08080'];
const CANDLES = [
  { x: -55, color: CANDLE_COLORS[0], delay: 0 },
  { x: -25, color: CANDLE_COLORS[1], delay: 0.15 },
  { x: 5,   color: CANDLE_COLORS[2], delay: 0.3 },
  { x: 35,  color: CANDLE_COLORS[3], delay: 0.1 },
  { x: 65,  color: CANDLE_COLORS[4], delay: 0.25 },
];

const Candle = ({ x, color, delay }) => (
  <g transform={`translate(${x}, 0)`}>
    <rect x="-5" y="0" width="10" height="30" rx="3" fill={color} />
    <rect x="-5" y="8" width="10" height="2" rx="1" fill="rgba(255,255,255,0.3)" />
    <rect x="-5" y="18" width="10" height="2" rx="1" fill="rgba(255,255,255,0.3)" />
    <line x1="0" y1="0" x2="0" y2="-6" stroke="#555" strokeWidth="1.5" />
    <motion.g
      animate={{ scaleY: [1, 1.2, 0.9, 1.1, 1], scaleX: [1, 0.8, 1.1, 0.9, 1], translateX: [0, -1, 1, -0.5, 0] }}
      transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut', delay }}
      style={{ transformOrigin: '0px -6px' }}
    >
      <ellipse cx="0" cy="-14" rx="6" ry="10" fill="#FFD700" opacity="0.9" />
      <ellipse cx="0" cy="-15" rx="4" ry="7" fill="#FF6B00" opacity="0.8" />
      <ellipse cx="0" cy="-17" rx="2" ry="4" fill="#FFF4A0" opacity="0.9" />
      <ellipse cx="0" cy="-14" rx="10" ry="14" fill="#FFD700" opacity="0.1" />
    </motion.g>
  </g>
);

export default function BirthdayCake() {
  const [bounce, setBounce] = useState(false);
  const [particles, setParticles] = useState([]);
  const [showSparkle, setShowSparkle] = useState(false);
  const [tapCount, setTapCount] = useState(0);
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });
  const sound = useSoundEffects();

  const handleCakeTap = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;
    const newCount = tapCount + 1;
    setTapCount(newCount);

    // 🎵 صوت الكعكة - يتغير مع كل نقرة
    sound.playCakeTap();
    setTimeout(() => sound.playSparkle(), 150);

    const newParticles = Array.from({ length: 10 }, (_, i) => ({
      id: Date.now() + i,
      x: cx, y: cy,
      color: CANDLE_COLORS[i % CANDLE_COLORS.length],
      angle: (i / 10) * Math.PI * 2,
    }));

    setParticles(newParticles);
    setBounce(true);
    setShowSparkle(true);

    setTimeout(() => setBounce(false), 600);
    setTimeout(() => setParticles([]), 1000);
    setTimeout(() => setShowSparkle(false), 1500);
  }, [tapCount, sound]);

  return (
    <motion.section
      ref={ref}
      className="relative z-20 py-16 flex flex-col items-center"
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
    >
      <motion.h2
        className="text-2xl md:text-3xl font-bold mb-10 text-center"
        style={{
          background: 'linear-gradient(135deg, #B76E79, #D4A843)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontFamily: 'Cairo, sans-serif',
        }}
      >
        🎂 اضغطي على الكعكة 🎂
      </motion.h2>

      <motion.div
        className="relative cursor-pointer select-none"
        onClick={handleCakeTap}
        animate={bounce ? { scale: [1, 1.15, 0.95, 1.05, 1], rotate: [0, -3, 3, -1, 0] } : {}}
        transition={{ duration: 0.6 }}
        whileHover={{ scale: 1.03 }}
        style={{ filter: 'drop-shadow(0 20px 40px rgba(183,110,121,0.3))' }}
      >
        <svg width="240" height="220" viewBox="0 0 240 220" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="155" width="200" height="55" rx="12" fill="url(#cakeGrad1)" />
          <rect x="20" y="155" width="200" height="15" rx="8" fill="url(#creamGrad)" />
          <rect x="35" y="105" width="170" height="55" rx="10" fill="url(#cakeGrad2)" />
          <rect x="35" y="105" width="170" height="14" rx="7" fill="url(#creamGrad)" />
          <rect x="55" y="65" width="130" height="45" rx="10" fill="url(#cakeGrad3)" />
          <rect x="55" y="65" width="130" height="14" rx="7" fill="url(#creamGrad)" />
          <g transform="translate(120, 65)">
            {CANDLES.map((c, i) => <Candle key={i} x={c.x} color={c.color} delay={c.delay} />)}
          </g>
          {[50, 90, 130, 170].map((x, i) => (
            <g key={i}>
              <circle cx={x} cy="155" r="8" fill="white" opacity="0.8" />
              <circle cx={x + 8} cy="158" r="5" fill="white" opacity="0.6" />
            </g>
          ))}
          {[40, 80, 120, 160, 200].map((x, i) => (
            <text key={i} x={x} y="185" fontSize="10" textAnchor="middle" fill="rgba(212,168,67,0.6)">★</text>
          ))}
          <defs>
            <linearGradient id="cakeGrad1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFB6C1" /><stop offset="100%" stopColor="#FF8FAB" />
            </linearGradient>
            <linearGradient id="cakeGrad2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DDA0DD" /><stop offset="100%" stopColor="#C885C8" />
            </linearGradient>
            <linearGradient id="cakeGrad3" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFD1DC" /><stop offset="100%" stopColor="#FFB6C1" />
            </linearGradient>
            <linearGradient id="creamGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" /><stop offset="100%" stopColor="#FFF0F5" />
            </linearGradient>
          </defs>
        </svg>

        <AnimatePresence>
          {showSparkle && (
            <motion.div className="absolute inset-0 flex items-center justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {['✨', '⭐', '💫', '🌟'].map((emoji, i) => (
                <motion.span
                  key={i}
                  className="absolute text-2xl"
                  initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
                  animate={{ scale: [0, 1.5, 0], x: [0, (i % 2 === 0 ? 1 : -1) * (40 + i * 15)], y: [0, -(30 + i * 20)], opacity: [1, 1, 0] }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                >{emoji}</motion.span>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {particles.map(p => (
            <motion.div
              key={p.id}
              className="absolute pointer-events-none rounded-full"
              style={{ left: p.x, top: p.y, width: 8, height: 8, background: p.color }}
              initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
              animate={{ scale: [0, 1, 0], x: Math.cos(p.angle) * 60, y: Math.sin(p.angle) * 60, opacity: [1, 1, 0] }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {tapCount > 0 && (
        <motion.p
          key={tapCount}
          initial={{ opacity: 0, y: -10, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0 }}
          className="mt-4 text-base font-bold"
          style={{ color: '#B76E79', fontFamily: 'Cairo, sans-serif' }}
        >
          {tapCount === 1 && '🎂 كعكة لذيذة! ✨'}
          {tapCount === 2 && '🕯️ أطفئي الشموع وتمني! 💫'}
          {tapCount >= 3 && '🌟 كل أمنياتك ستتحقق! ❤️'}
        </motion.p>
      )}

      {tapCount === 0 && (
        <motion.p
          className="mt-6 text-base"
          style={{ color: '#B76E79', fontFamily: 'Cairo, sans-serif' }}
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          انقري على الكعكة لمفاجأة صغيرة ✨
        </motion.p>
      )}
    </motion.section>
  );
}
