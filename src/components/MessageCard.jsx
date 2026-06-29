// MessageCard.jsx
// بطاقة رسالة قلبية بتأثير زجاجي أنيق مع زخارف
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { CONFIG } from '../data/config';

// 🌸 زهرة زخرفية صغيرة SVG
const FlowerDecor = ({ size = 24, color = '#D4A843', style }) => (
  <svg width={size} height={size} viewBox="0 0 30 30" style={style}>
    {[0, 60, 120, 180, 240, 300].map((angle, i) => (
      <ellipse
        key={i}
        cx={15 + Math.cos((angle * Math.PI) / 180) * 8}
        cy={15 + Math.sin((angle * Math.PI) / 180) * 8}
        rx="5" ry="3"
        fill={color}
        opacity="0.7"
        transform={`rotate(${angle}, ${15 + Math.cos((angle * Math.PI) / 180) * 8}, ${15 + Math.sin((angle * Math.PI) / 180) * 8})`}
      />
    ))}
    <circle cx="15" cy="15" r="5" fill={color} />
    <circle cx="15" cy="15" r="2.5" fill="white" opacity="0.6" />
  </svg>
);

export default function MessageCard() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <motion.section
      ref={ref}
      className="relative z-20 py-16 px-4"
      initial={{ opacity: 0, y: 80 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, ease: 'easeOut' }}
    >
      <div className="max-w-2xl mx-auto">
        {/* البطاقة الزجاجية */}
        <motion.div
          className="relative rounded-3xl p-8 md:p-12 overflow-hidden"
          style={{
            background: 'rgba(255, 255, 255, 0.35)',
            backdropFilter: 'blur(30px)',
            WebkitBackdropFilter: 'blur(30px)',
            border: '1px solid rgba(212, 168, 67, 0.3)',
            boxShadow: '0 20px 60px rgba(183,110,121,0.2), inset 0 1px 0 rgba(255,255,255,0.6)',
          }}
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.3 }}
        >
          {/* زخارف الزوايا */}
          <div className="absolute top-4 right-4">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}>
              <FlowerDecor size={32} color="#D4A843" />
            </motion.div>
          </div>
          <div className="absolute top-4 left-4">
            <motion.div animate={{ rotate: -360 }} transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}>
              <FlowerDecor size={28} color="#B76E79" />
            </motion.div>
          </div>
          <div className="absolute bottom-4 right-4">
            <motion.div animate={{ rotate: -360 }} transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}>
              <FlowerDecor size={26} color="#B76E79" />
            </motion.div>
          </div>
          <div className="absolute bottom-4 left-4">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}>
              <FlowerDecor size={30} color="#D4A843" />
            </motion.div>
          </div>

          {/* تدرج خلفي خفي */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, rgba(248,187,217,0.15) 0%, rgba(212,168,67,0.1) 50%, rgba(183,110,121,0.1) 100%)',
            }}
          />

          {/* أيقونة القلب */}
          <motion.div
            className="text-center text-5xl mb-6 relative z-10"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            💝
          </motion.div>

          {/* العنوان */}
          <motion.h2
            className="text-center text-2xl md:text-3xl font-bold mb-8 relative z-10"
            style={{
              background: 'linear-gradient(135deg, #B76E79, #D4A843)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontFamily: 'Cairo, sans-serif',
            }}
          >
            كل عام وأنتِ بخير يا {CONFIG.BIRTHDAY_NAME}
          </motion.h2>

          {/* خط فاصل */}
          <div
            className="mx-auto mb-8"
            style={{
              width: '80px',
              height: '2px',
              background: 'linear-gradient(90deg, transparent, #D4A843, transparent)',
            }}
          />

          {/* النص الرئيسي */}
          <motion.div
            className="relative z-10 text-center space-y-4"
            style={{ fontFamily: 'Cairo, sans-serif' }}
          >
            {[
              'أسأل الله أن يمنحكِ السعادة،',
              'والصحة، وراحة القلب،',
              'وأن يجعل أيامك مليئة بالابتسامة،',
              'وأن تتحقق كل أمنياتك،',
              'وأن يبقى الفرح رفيق دربك دائمًا.',
            ].map((line, i) => (
              <motion.p
                key={i}
                className="text-lg md:text-xl leading-relaxed"
                style={{ color: '#6B4F57' }}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + i * 0.15 }}
              >
                {line}
              </motion.p>
            ))}
          </motion.div>

          {/* الخاتمة */}
          <motion.div
            className="mt-10 text-center relative z-10"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <div
              className="mx-auto mb-6"
              style={{
                width: '80px',
                height: '2px',
                background: 'linear-gradient(90deg, transparent, #B76E79, transparent)',
              }}
            />
            <p
              className="text-xl font-bold"
              style={{
                background: 'linear-gradient(135deg, #B76E79, #D4A843)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontFamily: 'Cairo, sans-serif',
              }}
            >
              {CONFIG.FROM}
            </p>
          </motion.div>

          {/* زينة أضواء متحركة */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute pointer-events-none"
              style={{
                width: '4px',
                height: '4px',
                borderRadius: '50%',
                background: '#D4A843',
                left: `${15 + i * 18}%`,
                top: '50%',
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
                y: [0, -20, -40, -60],
              }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.6 }}
            />
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
