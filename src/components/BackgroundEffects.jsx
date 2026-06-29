// BackgroundEffects.jsx
// الخلفية المتحركة السحرية - تدرجات، جسيمات، نجوم، وتأثيرات بصرية
import React, { useEffect, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';

// ✨ نجمة صغيرة متوهجة
const Star = ({ style }) => (
  <motion.div
    className="absolute rounded-full"
    style={{
      width: style.size,
      height: style.size,
      background: `radial-gradient(circle, ${style.color} 0%, transparent 70%)`,
      left: style.left,
      top: style.top,
      ...style,
    }}
    animate={{
      opacity: [0, 1, 0],
      scale: [0.5, 1.2, 0.5],
    }}
    transition={{
      duration: style.duration,
      repeat: Infinity,
      delay: style.delay,
      ease: 'easeInOut',
    }}
  />
);

// 🌸 دائرة ضبابية كبيرة متحركة
const BlurOrb = ({ style }) => (
  <motion.div
    className="absolute rounded-full pointer-events-none"
    style={{
      width: style.size,
      height: style.size,
      background: style.gradient,
      filter: 'blur(60px)',
      opacity: style.opacity,
      left: style.left,
      top: style.top,
    }}
    animate={{
      x: [0, style.moveX, 0],
      y: [0, style.moveY, 0],
      scale: [1, 1.2, 1],
    }}
    transition={{
      duration: style.duration,
      repeat: Infinity,
      ease: 'easeInOut',
    }}
  />
);

// ✨ بريق صغير يظهر ويختفي
const Sparkle = ({ style }) => (
  <motion.div
    className="absolute pointer-events-none"
    style={{ left: style.left, top: style.top }}
    animate={{
      opacity: [0, 1, 0],
      scale: [0, 1, 0],
      rotate: [0, 180, 360],
    }}
    transition={{
      duration: style.duration,
      repeat: Infinity,
      delay: style.delay,
      ease: 'easeInOut',
    }}
  >
    <svg width={style.size} height={style.size} viewBox="0 0 20 20">
      <path
        d="M10 0 L11.2 8.8 L20 10 L11.2 11.2 L10 20 L8.8 11.2 L0 10 L8.8 8.8 Z"
        fill={style.color}
      />
    </svg>
  </motion.div>
);

export default function BackgroundEffects({ celebrateMode = false }) {
  // توليد النجوم بشكل عشوائي مرة واحدة
  const stars = useMemo(() => Array.from({ length: 40 }, (_, i) => ({
    id: i,
    size: `${Math.random() * 6 + 2}px`,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    duration: Math.random() * 3 + 2,
    delay: Math.random() * 4,
    color: ['#D4A843', '#F8BBD9', '#B76E79', '#ffffff'][Math.floor(Math.random() * 4)],
  })), []);

  // الدوائر الضبابية
  const orbs = useMemo(() => [
    { id: 1, size: '600px', gradient: 'radial-gradient(circle, rgba(183,110,121,0.3), transparent)', opacity: 0.6, left: '-10%', top: '-10%', moveX: 40, moveY: 30, duration: 12 },
    { id: 2, size: '500px', gradient: 'radial-gradient(circle, rgba(212,168,67,0.2), transparent)', opacity: 0.5, left: '60%', top: '30%', moveX: -30, moveY: 50, duration: 15 },
    { id: 3, size: '400px', gradient: 'radial-gradient(circle, rgba(248,187,217,0.4), transparent)', opacity: 0.7, left: '30%', top: '60%', moveX: 50, moveY: -30, duration: 10 },
    { id: 4, size: '350px', gradient: 'radial-gradient(circle, rgba(183,110,121,0.2), transparent)', opacity: 0.4, left: '80%', top: '70%', moveX: -40, moveY: -20, duration: 18 },
    { id: 5, size: '450px', gradient: 'radial-gradient(circle, rgba(212,168,67,0.15), transparent)', opacity: 0.5, left: '10%', top: '70%', moveX: 20, moveY: -40, duration: 14 },
  ], []);

  // البريق
  const sparkles = useMemo(() => Array.from({ length: 25 }, (_, i) => ({
    id: i,
    size: Math.random() * 12 + 6,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    duration: Math.random() * 3 + 2,
    delay: Math.random() * 5,
    color: ['#D4A843', '#B76E79', '#F8BBD9'][Math.floor(Math.random() * 3)],
  })), []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* التدرج الأساسي المتحرك */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, #FDF8F0 0%, #FFE4EC 25%, #FDF0E8 50%, #FFE4EC 75%, #FDF8F0 100%)',
          backgroundSize: '400% 400%',
        }}
        animate={{
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
      />

      {/* الدوائر الضبابية */}
      {orbs.map(orb => <BlurOrb key={orb.id} style={orb} />)}

      {/* خطوط ضوئية خفية */}
      <div
        className="absolute inset-0"
        style={{
          background: 'repeating-linear-gradient(45deg, transparent, transparent 200px, rgba(212,168,67,0.02) 200px, rgba(212,168,67,0.02) 201px)',
        }}
      />

      {/* النجوم المتوهجة */}
      {stars.map(star => <Star key={star.id} style={star} />)}

      {/* البريق */}
      {sparkles.map(sp => <Sparkle key={sp.id} style={sp} />)}

      {/* توهج الاحتفال - يظهر عند الضغط على الزر */}
      {celebrateMode && (
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.3, 0] }}
          transition={{ duration: 1 }}
          style={{
            background: 'radial-gradient(ellipse at center, rgba(212,168,67,0.4) 0%, rgba(183,110,121,0.3) 50%, transparent 70%)',
          }}
        />
      )}
    </div>
  );
}
