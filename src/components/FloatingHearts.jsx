// FloatingHearts.jsx
// قلوب صغيرة أنيقة تطفو للأعلى بهدوء
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const HEART_COLORS = ['#FF6B9D', '#B76E79', '#FF85A2', '#D4A843', '#FFB6C1'];

const Heart = ({ x, size, duration, delay, color }) => (
  <motion.div
    className="absolute pointer-events-none"
    style={{ left: `${x}%`, bottom: '-50px' }}
    animate={{
      y: [0, -(window.innerHeight + 100)],
      x: [0, Math.sin(x * 0.1) * 40, -Math.sin(x * 0.1) * 30, 0],
      opacity: [0, 0.8, 0.8, 0],
      scale: [0.5, 1, 0.8],
    }}
    transition={{
      duration,
      repeat: Infinity,
      delay,
      ease: 'easeOut',
    }}
  >
    <svg width={size} height={size} viewBox="0 0 20 18" fill={color}>
      <path d="M10 17 C10 17 1 11 1 5.5 C1 2.9 3.1 1 5.5 1 C7.2 1 8.7 2 10 3.5 C11.3 2 12.8 1 14.5 1 C16.9 1 19 2.9 19 5.5 C19 11 10 17 10 17Z" />
    </svg>
  </motion.div>
);

export default function FloatingHearts({ count = 10, burst = false }) {
  const hearts = useMemo(() => Array.from({ length: burst ? count * 3 : count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    size: Math.random() * 14 + 8,
    duration: Math.random() * 4 + 5,
    delay: Math.random() * 6,
    color: HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)],
  })), [count, burst]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-10">
      {hearts.map(h => (
        <Heart key={h.id} {...h} />
      ))}
    </div>
  );
}
