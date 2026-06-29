// LoadingScreen.jsx
// شاشة التحميل الجميلة قبل ظهور الموقع
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, #FDF8F0 0%, #FFE4EC 50%, #FDF8F0 100%)',
          }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        >
          {/* بالون كبير يتحرك */}
          <motion.div
            animate={{
              y: [-10, 10, -10],
              rotate: [-5, 5, -5],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="text-8xl mb-8 select-none"
            style={{ filter: 'drop-shadow(0 10px 20px rgba(183,110,121,0.3))' }}
          >
            🎈
          </motion.div>

          {/* نص التحميل */}
          <motion.p
            className="text-2xl font-bold text-center"
            style={{
              background: 'linear-gradient(135deg, #B76E79, #D4A843)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontFamily: 'Cairo, sans-serif',
            }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            جارٍ تجهيز مفاجأة جميلة...
          </motion.p>

          {/* نقاط التحميل */}
          <div className="flex gap-2 mt-6">
            {[0, 1, 2].map(i => (
              <motion.div
                key={i}
                className="w-3 h-3 rounded-full"
                style={{ background: 'linear-gradient(135deg, #B76E79, #D4A843)' }}
                animate={{ scale: [0.5, 1.2, 0.5], opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
              />
            ))}
          </div>

          {/* تأثير البريق */}
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${10 + i * 12}%`,
                top: `${20 + Math.sin(i) * 30}%`,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            >
              <svg width="16" height="16" viewBox="0 0 20 20">
                <path
                  d="M10 0 L11.2 8.8 L20 10 L11.2 11.2 L10 20 L8.8 11.2 L0 10 L8.8 8.8 Z"
                  fill={i % 2 === 0 ? '#D4A843' : '#B76E79'}
                />
              </svg>
            </motion.div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
