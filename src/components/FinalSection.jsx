// FinalSection.jsx
// القسم الختامي مع رسالة الإغلاق الجميلة
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { CONFIG } from '../data/config';

export default function FinalSection() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <motion.section
      ref={ref}
      className="relative z-20 py-20 px-4 text-center"
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 1 }}
    >
      <div className="max-w-2xl mx-auto">
        {/* أيقونة القلب الكبيرة */}
        <motion.div
          className="text-7xl mb-8 select-none"
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ duration: 0.8, type: 'spring', bounce: 0.4, delay: 0.2 }}
        >
          ❤️
        </motion.div>

        {/* العنوان */}
        <motion.h2
          className="text-3xl md:text-4xl font-black mb-8"
          style={{
            background: 'linear-gradient(135deg, #B76E79, #D4A843)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontFamily: 'Cairo, sans-serif',
            lineHeight: '1.6',
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          اليوم نحتفل بكِ...
        </motion.h2>

        {/* النص */}
        {[
          'ونشكركِ على كل اللطف والمحبة التي تنشرينها.',
          'نسأل الله أن يجعل القادم من حياتك أجمل،',
          'وأن يرزقكِ الصحة، والسعادة، وراحة البال.',
        ].map((text, i) => (
          <motion.p
            key={i}
            className="text-lg md:text-xl mb-4 leading-relaxed"
            style={{ color: '#8B6670', fontFamily: 'Cairo, sans-serif' }}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 + i * 0.2 }}
          >
            {text}
          </motion.p>
        ))}

        {/* الاسم الكبير */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 1.2, type: 'spring' }}
          className="mt-10"
        >
          <p
            className="text-2xl font-bold mb-2"
            style={{ color: '#B76E79', fontFamily: 'Cairo, sans-serif' }}
          >
            كل عام وأنتِ بخير يا
          </p>
          <p
            className="text-4xl md:text-5xl font-black"
            style={{
              background: 'linear-gradient(135deg, #B76E79, #D4A843, #C2185B)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontFamily: 'Cairo, sans-serif',
            }}
          >
            {CONFIG.BIRTHDAY_NAME}
          </p>
        </motion.div>

        {/* قلب ختامي */}
        <motion.div
          className="text-5xl mt-8 select-none"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1.5 }}
        >
          <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            ❤️
          </motion.span>
        </motion.div>
      </div>
    </motion.section>
  );
}
