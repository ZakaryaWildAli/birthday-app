// FloatingBalloons.jsx
// بالونات ملونة تطفو للأعلى باستمرار بأحجام وسرعات مختلفة
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

// ألوان البالونات الجميلة
const BALLOON_COLORS = [
  '#FF6B9D', '#FFB347', '#FF69B4', '#87CEEB', '#98FB98',
  '#DDA0DD', '#F08080', '#FFDAB9', '#B76E79', '#D4A843',
  '#FF85A2', '#FFD700', '#C8A2C8', '#87CEFA',
];

// 🎈 بالون واحد SVG بشكل جميل
const Balloon = ({ color, x, size, duration, delay, rotate, fast }) => {
  const speedMultiplier = fast ? 0.4 : 1;

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: `${x}%`, bottom: '-120px' }}
      animate={{
        y: [0, -window.innerHeight - 200],
        x: [0, Math.sin(x) * 30, -Math.sin(x) * 20, 0],
        rotate: [rotate, rotate + 15, rotate - 15, rotate],
      }}
      transition={{
        y: { duration: duration * speedMultiplier, repeat: Infinity, ease: 'linear', delay },
        x: { duration: (duration * speedMultiplier) / 3, repeat: Infinity, ease: 'easeInOut', delay },
        rotate: { duration: 3, repeat: Infinity, ease: 'easeInOut', delay },
      }}
    >
      <svg
        width={size}
        height={size * 1.4}
        viewBox="0 0 60 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* جسم البالون */}
        <ellipse cx="30" cy="30" rx="25" ry="28" fill={color} opacity="0.9" />

        {/* بريق البالون */}
        <ellipse cx="22" cy="18" rx="8" ry="10" fill="white" opacity="0.3" />
        <ellipse cx="19" cy="14" rx="4" ry="5" fill="white" opacity="0.5" />

        {/* خيط البالون */}
        <path
          d="M30 58 Q35 65 30 72 Q25 79 30 80"
          stroke={color}
          strokeWidth="1.5"
          fill="none"
          opacity="0.7"
        />

        {/* رابط البالون */}
        <path
          d="M26 56 Q30 60 34 56"
          stroke={color}
          strokeWidth="2"
          fill={color}
          opacity="0.8"
        />
      </svg>
    </motion.div>
  );
};

export default function FloatingBalloons({ count = 15, fast = false }) {
  // إنشاء البالونات مرة واحدة بمعاملات عشوائية
  const balloons = useMemo(() => Array.from({ length: count }, (_, i) => ({
    id: i,
    color: BALLOON_COLORS[i % BALLOON_COLORS.length],
    x: (i / count) * 100 + Math.random() * 5,
    size: Math.random() * 25 + 30, // 30-55px
    duration: Math.random() * 8 + 10, // 10-18 ثانية
    delay: Math.random() * 10,
    rotate: Math.random() * 20 - 10,
  })), [count]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-10">
      {balloons.map(b => (
        <Balloon key={b.id} {...b} fast={fast} />
      ))}
    </div>
  );
}
