// Footer.jsx
import React from 'react';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="relative z-20 py-10 text-center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div
          className="w-48 h-px mx-auto mb-6"
          style={{ background: 'linear-gradient(90deg, transparent, #D4A843, transparent)' }}
        />
        <motion.p
          className="text-lg font-bold mb-1"
          style={{
            background: 'linear-gradient(135deg, #B76E79, #D4A843)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontFamily: 'Cairo, sans-serif',
          }}
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          صُنع بكل الحب ❤️
        </motion.p>
        <p style={{ color: '#B76E79', fontFamily: 'Cairo, sans-serif', fontSize: '0.9rem' }}>
          خصيصًا من أجلكِ ✨
        </p>
        <div className="flex justify-center gap-3 mt-4 text-xl">
          {['🌸', '✨', '💝', '✨', '🌸'].map((e, i) => (
            <motion.span
              key={i}
              animate={{ y: [-2, 2, -2] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
            >
              {e}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </footer>
  );
}
