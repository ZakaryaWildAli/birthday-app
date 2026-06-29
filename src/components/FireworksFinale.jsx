// FireworksFinale.jsx - مع أصوات الألعاب النارية
import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactConfetti from 'react-confetti';
import { CONFIG } from '../data/config';
import { playFirework, playBirthdayMelody, playSparkle } from '../hooks/useSound';

const Firework = ({ x, y, color, size, delay }) => {
  const particles = useMemo(() => Array.from({ length: 16 }, (_, i) => ({
    angle: (i / 16) * Math.PI * 2,
    length: Math.random() * 80 + 60,
    id: i,
  })), []);

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%`, zIndex: 100 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0] }}
      transition={{ duration: 2, delay, ease: 'easeOut' }}
    >
      <motion.div
        style={{ width: size, height: size, borderRadius: '50%', background: color, position: 'absolute', transform: 'translate(-50%, -50%)', boxShadow: `0 0 ${size * 3}px ${color}` }}
        initial={{ scale: 0 }}
        animate={{ scale: [0, 2, 0] }}
        transition={{ duration: 1.5, delay, ease: 'easeOut' }}
      />
      {particles.map(p => (
        <motion.div
          key={p.id}
          style={{ width: 4, height: 4, borderRadius: '50%', background: color, position: 'absolute', transform: 'translate(-50%, -50%)', boxShadow: `0 0 6px ${color}` }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
          animate={{ x: Math.cos(p.angle) * p.length, y: Math.sin(p.angle) * p.length, opacity: 0, scale: 0 }}
          transition={{ duration: 1.5, delay, ease: 'easeOut' }}
        />
      ))}
    </motion.div>
  );
};

const FIREWORK_COLORS = ['#FFD700','#FF6B9D','#00CED1','#FF4500','#9370DB','#32CD32','#FF69B4','#FFA500','#D4A843','#B76E79'];
const FIREWORK_POSITIONS = [
  {x:20,y:20},{x:50,y:15},{x:80,y:20},{x:15,y:50},{x:85,y:50},
  {x:30,y:35},{x:70,y:35},{x:50,y:45},{x:25,y:70},{x:75,y:70},{x:50,y:75},
];

export default function FireworksFinale({ active, onComplete }) {
  const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    const h = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, []);

  useEffect(() => {
    if (active) {
      // 🎵 لحن عيد الميلاد + ألعاب نارية
      playBirthdayMelody();

      // أصوات الألعاب النارية على فترات
      FIREWORK_POSITIONS.forEach((_, i) => {
        setTimeout(() => playFirework(), i * 250);
      });

      // بريق إضافي
      setTimeout(() => playSparkle(), 1500);
      setTimeout(() => playSparkle(), 3000);

      setTimeout(() => setShowMessage(true), 500);
      setTimeout(() => {
        setShowMessage(false);
        if (onComplete) onComplete();
      }, 9000);
    }
  }, [active, onComplete]);

  if (!active) return null;

  return (
    <AnimatePresence>
      {active && (
        <motion.div className="fixed inset-0 pointer-events-none" style={{ zIndex: 200 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div
            className="absolute inset-0"
            animate={{ background: [
              'radial-gradient(ellipse at center, rgba(212,168,67,0.3) 0%, rgba(183,110,121,0.2) 50%, transparent 70%)',
              'radial-gradient(ellipse at center, rgba(183,110,121,0.3) 0%, rgba(100,149,237,0.2) 50%, transparent 70%)',
              'radial-gradient(ellipse at center, rgba(255,215,0,0.4) 0%, rgba(183,110,121,0.2) 50%, transparent 70%)',
            ]}}
            transition={{ duration: 2, repeat: 4 }}
          />

          <ReactConfetti
            width={windowSize.width}
            height={windowSize.height}
            numberOfPieces={400}
            gravity={0.2}
            colors={['#FFD700','#B76E79','#FF6B9D','#D4A843','#FF85A2','#C8A2C8','#87CEEB']}
            recycle={false}
          />

          {FIREWORK_POSITIONS.map((pos, i) => (
            <Firework key={i} x={pos.x} y={pos.y} color={FIREWORK_COLORS[i % FIREWORK_COLORS.length]} size={Math.random() * 10 + 8} delay={i * 0.25} />
          ))}

          <AnimatePresence>
            {showMessage && (
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.2 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              >
                <div className="relative mx-4 p-8 md:p-14 rounded-3xl text-center" style={{ background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(30px)', border: '2px solid rgba(212,168,67,0.5)', boxShadow: '0 30px 80px rgba(183,110,121,0.4)', maxWidth: '600px', width: '100%' }}>
                  <motion.div className="text-7xl mb-6" animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.2, 1] }} transition={{ duration: 1, repeat: Infinity }}>🎆</motion.div>
                  <motion.h1
                    className="text-3xl md:text-4xl font-black mb-6"
                    style={{ background: 'linear-gradient(135deg, #B76E79 0%, #D4A843 50%, #C2185B 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontFamily: 'Cairo, sans-serif', lineHeight: '1.5' }}
                  >
                    كل عام وأنتِ بخير<br />يا {CONFIG.BIRTHDAY_NAME}
                  </motion.h1>
                  <div className="mx-auto mb-6" style={{ width: '100px', height: '3px', background: 'linear-gradient(90deg, transparent, #D4A843, transparent)' }} />
                  <p className="text-lg md:text-xl leading-relaxed" style={{ color: '#6B4F57', fontFamily: 'Cairo, sans-serif' }}>
                    نسأل الله أن يجعل أيامك كلها سعادة وفرحًا.
                  </p>
                  <div className="flex justify-center gap-3 mt-6 text-3xl">
                    {['❤️','💛','🧡','💜','💙'].map((h, i) => (
                      <motion.span key={i} animate={{ y: [-5, 5, -5], scale: [1, 1.2, 1] }} transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}>{h}</motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
