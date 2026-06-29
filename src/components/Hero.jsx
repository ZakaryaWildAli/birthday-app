// Hero.jsx
// القسم الرئيسي - العنوان الكبير والصورة الدائرية
import React from 'react';
import { motion } from 'framer-motion';
import { CONFIG } from '../data/config';

// رسوم متحركة عند الظهور
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
};

// صورة دائرية تطفو بلطف مع توهج
const FloatingPhoto = ({ src }) => (
  <motion.div
    className="relative mx-auto mt-10"
    style={{ width: 'min(280px, 70vw)', height: 'min(280px, 70vw)' }}
    animate={{
      y: [-10, 10, -10],
      rotate: [-1, 1, -1],
      scale: [1, 1.02, 1],
    }}
    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
  >
    {/* توهج خلف الصورة */}
    <div
      className="absolute inset-0 rounded-full"
      style={{
        background: 'radial-gradient(circle, rgba(212,168,67,0.4) 0%, rgba(183,110,121,0.3) 50%, transparent 70%)',
        transform: 'scale(1.3)',
        filter: 'blur(20px)',
      }}
    />

    {/* حلقة ذهبية */}
    <motion.div
      className="absolute inset-0 rounded-full"
      style={{
        border: '3px solid transparent',
        background: 'linear-gradient(135deg, #D4A843, #B76E79, #D4A843) border-box',
        WebkitMask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
        WebkitMaskComposite: 'destination-out',
        maskComposite: 'exclude',
      }}
      animate={{ rotate: 360 }}
      transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
    />

    {/* حلقة وردية ثانية */}
    <motion.div
      className="absolute rounded-full"
      style={{
        inset: '-8px',
        border: '2px solid rgba(183,110,121,0.3)',
      }}
      animate={{ scale: [1, 1.05, 1], opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    />

    {/* الصورة */}
    <div className="absolute inset-2 rounded-full overflow-hidden shadow-2xl"
      style={{ boxShadow: '0 20px 60px rgba(183,110,121,0.4)' }}>
      <img
        src={src}
        alt={CONFIG.BIRTHDAY_NAME}
        className="w-full h-full object-cover object-right"
        onError={(e) => {
          // إذا لم توجد الصورة، يعرض placeholder جميل
          e.target.style.display = 'none';
          e.target.parentElement.innerHTML = `
            <div style="
              width:100%; height:100%;
              background: linear-gradient(135deg, #FFE4EC, #FDF8F0, #FFE4EC);
              display:flex; align-items:center; justify-content:center;
              font-size: 5rem;
            ">🌸</div>
          `;
        }}
      />
    </div>

    {/* بريق فوق الصورة */}
    {[0, 1, 2, 3].map(i => (
      <motion.div
        key={i}
        className="absolute"
        style={{
          top: `${[5, 80, 15, 75][i]}%`,
          left: `${[80, 10, 20, 85][i]}%`,
        }}
        animate={{ opacity: [0, 1, 0], scale: [0, 1.2, 0], rotate: [0, 180, 360] }}
        transition={{ duration: 2, repeat: Infinity, delay: i * 0.6 }}
      >
        <svg width="16" height="16" viewBox="0 0 20 20">
          <path d="M10 0 L11.2 8.8 L20 10 L11.2 11.2 L10 20 L8.8 11.2 L0 10 L8.8 8.8 Z" fill="#D4A843" />
        </svg>
      </motion.div>
    ))}
  </motion.div>
);

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 text-center z-20">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-3xl mx-auto w-full"
      >
        {/* رمز الاحتفال */}
        <motion.div
          variants={itemVariants}
          className="text-6xl mb-4 select-none"
          animate={{ rotate: [-5, 5, -5], scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          🎉
        </motion.div>

        {/* عيد ميلاد سعيد */}
        <motion.h2
          variants={itemVariants}
          className="text-2xl md:text-3xl font-semibold mb-2"
          style={{ color: '#B76E79', fontFamily: 'Cairo, sans-serif' }}
        >
          كل عام وأنتِ بخير يا
        </motion.h2>

        {/* الاسم الكبير */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight"
          style={{
            background: 'linear-gradient(135deg, #B76E79 0%, #D4A843 40%, #C2185B 70%, #D4A843 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontFamily: 'Cairo, sans-serif',
            textShadow: 'none',
            filter: 'drop-shadow(0 2px 10px rgba(183,110,121,0.3))',
          }}
        >
          {CONFIG.BIRTHDAY_NAME}
        </motion.h1>

        {/* خط فاصل ذهبي */}
        <motion.div
          variants={itemVariants}
          className="mx-auto mb-6"
          style={{
            width: '120px',
            height: '3px',
            background: 'linear-gradient(90deg, transparent, #D4A843, #B76E79, #D4A843, transparent)',
            borderRadius: '2px',
          }}
        />

        {/* الرسالة الرئيسية */}
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl leading-relaxed"
          style={{
            color: '#8B6670',
            fontFamily: 'Cairo, sans-serif',
            lineHeight: '2',
          }}
        >
          {CONFIG.MAIN_MESSAGE}
        </motion.p>

        {/* الصورة الدائرية */}
        <motion.div variants={itemVariants}>
          <FloatingPhoto src={CONFIG.PHOTO} />
        </motion.div>

        {/* أيقونات زخرفية */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center gap-4 mt-8 text-3xl"
        >
          {['🌸', '✨', '💝', '✨', '🌸'].map((emoji, i) => (
            <motion.span
              key={i}
              className="select-none"
              animate={{ y: [-3, 3, -3], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.3, ease: 'easeInOut' }}
            >
              {emoji}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
