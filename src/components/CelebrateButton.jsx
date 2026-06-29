// CelebrateButton.jsx - مع أصوات احتفالية
import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSoundEffects } from '../hooks/useSound';

export default function CelebrateButton({ onCelebrate, clickCount }) {
  const [isPressed, setIsPressed] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [shake, setShake] = useState(false);
  const sound = useSoundEffects();

  const handleClick = useCallback(() => {
    setIsPressed(true);
    setShake(true);
    setShowMessage(true);

    // 🎵 صوت احتفالي
    sound.playCelebration();

    // بريق إضافي بعد لحظة
    setTimeout(() => sound.playSparkle(), 400);

    onCelebrate();

    setTimeout(() => setIsPressed(false), 300);
    setTimeout(() => setShake(false), 600);
    setTimeout(() => setShowMessage(false), 3000);
  }, [onCelebrate, sound]);

  return (
    <section className="relative z-20 py-16 flex flex-col items-center">
      <motion.div
        animate={shake ? { x: [-3, 3, -3, 3, -2, 2, -1, 1, 0] } : {}}
        transition={{ duration: 0.5 }}
      >
        <motion.button
          onClick={handleClick}
          className="relative px-10 py-5 rounded-full text-white font-bold text-xl md:text-2xl shadow-2xl btn-celebrate"
          style={{
            fontFamily: 'Cairo, sans-serif',
            background: 'linear-gradient(135deg, #B76E79 0%, #D4A843 50%, #C2185B 100%)',
            backgroundSize: '200% 200%',
            boxShadow: isPressed
              ? '0 5px 20px rgba(183,110,121,0.8), 0 0 40px rgba(212,168,67,0.6)'
              : '0 10px 40px rgba(183,110,121,0.5), 0 0 20px rgba(212,168,67,0.3)',
            minWidth: '260px',
          }}
          whileHover={{
            scale: 1.05,
            boxShadow: '0 15px 50px rgba(183,110,121,0.7), 0 0 60px rgba(212,168,67,0.4)',
          }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 400, damping: 10 }}
          onMouseEnter={() => sound.playSoftPing(600, 0.15)}
        >
          <motion.div className="absolute inset-0 rounded-full overflow-hidden" style={{ pointerEvents: 'none' }}>
            <motion.div
              className="absolute top-0 h-full"
              style={{
                width: '60%',
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
              }}
              animate={{ left: ['-60%', '160%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear', repeatDelay: 1 }}
            />
          </motion.div>
          <span className="relative z-10">🎉 احتفلوا معها 🎉</span>
        </motion.button>
      </motion.div>

      {clickCount > 0 && clickCount < 3 && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 text-sm"
          style={{ color: '#B76E79', fontFamily: 'Cairo, sans-serif' }}
        >
          {clickCount === 1 && '✨ اضغط مرة أخرى للمزيد من الفرح!'}
          {clickCount === 2 && '🎆 اضغط مرة أخيرة للمفاجأة الكبرى!'}
        </motion.p>
      )}

      <AnimatePresence>
        {showMessage && clickCount < 3 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            transition={{ duration: 0.5 }}
            className="mt-8 px-8 py-5 rounded-2xl text-center glass-dark"
            style={{ maxWidth: '400px' }}
          >
            <motion.p
              className="text-xl font-bold"
              style={{
                background: 'linear-gradient(135deg, #B76E79, #D4A843)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontFamily: 'Cairo, sans-serif',
              }}
              animate={{ scale: [0.9, 1.05, 1] }}
              transition={{ duration: 0.5 }}
            >
              نتمنى أن تتحقق جميع أمنياتك ❤️
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
