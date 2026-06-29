// App.jsx - النسخة الكاملة مع الأصوات
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactConfetti from 'react-confetti';

import LoadingScreen from './components/LoadingScreen';
import BackgroundEffects from './components/BackgroundEffects';
import FloatingBalloons from './components/FloatingBalloons';
import FloatingHearts from './components/FloatingHearts';
import Hero from './components/Hero';
import CelebrateButton from './components/CelebrateButton';
import BirthdayCake from './components/BirthdayCake';
import MessageCard from './components/MessageCard';
import FireworksFinale from './components/FireworksFinale';
import FinalSection from './components/FinalSection';
import Footer from './components/Footer';
import MuteButton from './components/MuteButton';

import { playBirthdayMelody, playSparkle } from './hooks/useSound';

export default function App() {
  const [isLoading, setIsLoading]                       = useState(true);
  const [celebrateMode, setCelebrateMode]               = useState(false);
  const [clickCount, setClickCount]                     = useState(0);
  const [showConfetti, setShowConfetti]                 = useState(false);
  const [showCelebrateConfetti, setShowCelebrateConfetti] = useState(false);
  const [balloonsFast, setBalloonsFast]                 = useState(false);
  const [heartsBurst, setHeartsBurst]                   = useState(false);
  const [finaleActive, setFinaleActive]                 = useState(false);
  const [windowSize, setWindowSize]                     = useState({ width: window.innerWidth, height: window.innerHeight });

  useEffect(() => {
    const onResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // شاشة التحميل ثم لحن الترحيب
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      setTimeout(() => {
        setShowConfetti(true);
        playBirthdayMelody();          // 🎵 لحن عيد الميلاد عند الفتح
        setTimeout(() => playSparkle(), 1200);
        setTimeout(() => setShowConfetti(false), 5000);
      }, 600);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleCelebrate = useCallback(() => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    setCelebrateMode(true);
    setShowCelebrateConfetti(true);
    setBalloonsFast(true);
    setHeartsBurst(true);

    setTimeout(() => {
      setCelebrateMode(false);
      setShowCelebrateConfetti(false);
      setBalloonsFast(false);
      setHeartsBurst(false);
    }, 5000);

    if (newCount === 3) {
      setTimeout(() => setFinaleActive(true), 500);
    }
  }, [clickCount]);

  const handleFinaleComplete = useCallback(() => setFinaleActive(false), []);

  return (
    <div className="relative min-h-screen" dir="rtl" style={{ fontFamily: 'Cairo, sans-serif' }}>
      <LoadingScreen isLoading={isLoading} />
      <BackgroundEffects celebrateMode={celebrateMode} />
      <FloatingBalloons count={15} fast={balloonsFast} />
      <FloatingHearts count={heartsBurst ? 20 : 8} burst={heartsBurst} />

      {showConfetti && (
        <ReactConfetti
          width={windowSize.width} height={windowSize.height}
          numberOfPieces={200} gravity={0.15} recycle={false}
          colors={['#FFD700','#B76E79','#FF6B9D','#D4A843','#FF85A2','#C8A2C8']}
          style={{ position: 'fixed', top: 0, left: 0, zIndex: 50 }}
        />
      )}
      {showCelebrateConfetti && (
        <ReactConfetti
          width={windowSize.width} height={windowSize.height}
          numberOfPieces={300} gravity={0.2} recycle={false}
          colors={['#FFD700','#B76E79','#FF6B9D','#D4A843','#FF85A2']}
          style={{ position: 'fixed', top: 0, left: 0, zIndex: 50 }}
        />
      )}

      <FireworksFinale active={finaleActive} onComplete={handleFinaleComplete} />

      {/* زر الكتم - يطفو دائماً */}
      {!isLoading && <MuteButton />}

      <AnimatePresence>
        {!isLoading && (
          <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="relative">
            <Hero />
            <SectionDivider />
            <CelebrateButton onCelebrate={handleCelebrate} clickCount={clickCount} />
            <SectionDivider />
            <BirthdayCake />
            <SectionDivider />
            <MessageCard />
            <SectionDivider />
            <SectionDivider />
            <FinalSection />
            <Footer />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}

function SectionDivider() {
  return (
    <div className="relative z-20 flex items-center justify-center py-4 px-8">
      <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,168,67,0.3))' }} />
      <motion.div className="mx-4 text-lg select-none" animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}>✨</motion.div>
      <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(212,168,67,0.3), transparent)' }} />
    </div>
  );
}
