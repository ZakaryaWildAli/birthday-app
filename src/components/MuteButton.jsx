// MuteButton.jsx
// زر كتم/تشغيل الصوت - يطفو في الزاوية
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { toggleMute } from '../hooks/useSound';

export default function MuteButton() {
  const [muted, setMuted] = useState(false);

  const handleToggle = () => {
    const newMuted = toggleMute();
    setMuted(newMuted);
  };

  return (
    <motion.button
      onClick={handleToggle}
      className="fixed bottom-6 left-6 z-50 w-14 h-14 rounded-full flex items-center justify-center text-2xl shadow-lg"
      style={{
        background: muted
          ? 'rgba(180,180,180,0.85)'
          : 'linear-gradient(135deg, #B76E79, #D4A843)',
        backdropFilter: 'blur(12px)',
        border: '2px solid rgba(255,255,255,0.4)',
        boxShadow: '0 8px 32px rgba(183,110,121,0.3)',
        cursor: 'pointer',
      }}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.9 }}
      title={muted ? 'تشغيل الصوت' : 'كتم الصوت'}
    >
      <motion.span
        key={muted ? 'muted' : 'unmuted'}
        initial={{ scale: 0, rotate: -90 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 300 }}
      >
        {muted ? '🔇' : '🔊'}
      </motion.span>

      {/* تلميح نصي */}
      <motion.div
        className="absolute right-16 whitespace-nowrap text-sm font-bold px-3 py-1 rounded-full pointer-events-none"
        style={{
          background: 'rgba(255,255,255,0.9)',
          color: '#B76E79',
          fontFamily: 'Cairo, sans-serif',
          boxShadow: '0 4px 12px rgba(183,110,121,0.2)',
        }}
        initial={{ opacity: 0, x: -10 }}
        whileHover={{ opacity: 1, x: 0 }}
        animate={{ opacity: 0 }}
      >
        {muted ? 'تشغيل الصوت' : 'كتم الصوت'}
      </motion.div>
    </motion.button>
  );
}
