// hooks/useSound.js
// نظام الأصوات - يولّد الأصوات برمجياً بدون ملفات خارجية
// يستخدم Web Audio API المدمج في المتصفح

let audioContext = null;

// تهيئة سياق الصوت (يجب أن يكون بعد تفاعل المستخدم)
function getAudioContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioContext.state === 'suspended') {
    audioContext.resume();
  }
  return audioContext;
}

// ====================================
// دوال توليد الأصوات
// ====================================

/**
 * صوت "بينغ" ناعم - للنقر على الكعكة والعناصر
 */
export function playSoftPing(frequency = 880, duration = 0.3) {
  try {
    const ctx = getAudioContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(frequency * 1.5, ctx.currentTime + duration * 0.3);
    oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.8, ctx.currentTime + duration);

    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration);
  } catch (e) { /* تجاهل الأخطاء الصامتة */ }
}

/**
 * صوت "بريق" - للبريق والنجوم
 */
export function playSparkle() {
  try {
    const ctx = getAudioContext();
    const frequencies = [1200, 1500, 1800, 2100, 2400];

    frequencies.forEach((freq, i) => {
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.05);

      gainNode.gain.setValueAtTime(0, ctx.currentTime + i * 0.05);
      gainNode.gain.linearRampToValueAtTime(0.15, ctx.currentTime + i * 0.05 + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.05 + 0.2);

      oscillator.start(ctx.currentTime + i * 0.05);
      oscillator.stop(ctx.currentTime + i * 0.05 + 0.2);
    });
  } catch (e) { }
}

/**
 * صوت "احتفال" - عند الضغط على زر الاحتفال
 */
export function playCelebration() {
  try {
    const ctx = getAudioContext();
    // تسلسل نوتات موسيقية احتفالية
    const notes = [
      { freq: 523.25, time: 0 },      // C5
      { freq: 659.25, time: 0.12 },   // E5
      { freq: 783.99, time: 0.24 },   // G5
      { freq: 1046.5, time: 0.36 },   // C6
      { freq: 1318.5, time: 0.5 },    // E6
      { freq: 1567.98, time: 0.65 },  // G6
    ];

    notes.forEach(({ freq, time }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      filter.type = 'lowpass';
      filter.frequency.value = 3000;

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + time);

      gain.gain.setValueAtTime(0, ctx.currentTime + time);
      gain.gain.linearRampToValueAtTime(0.25, ctx.currentTime + time + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + time + 0.3);

      osc.start(ctx.currentTime + time);
      osc.stop(ctx.currentTime + time + 0.35);
    });
  } catch (e) { }
}

/**
 * صوت "ألعاب نارية" - للختام الأسطوري
 */
export function playFirework() {
  try {
    const ctx = getAudioContext();

    // ضجيج الانفجار
    const bufferSize = ctx.sampleRate * 0.5;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const noiseGain = ctx.createGain();
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.value = 800;
    noiseFilter.Q.value = 0.5;

    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(ctx.destination);

    noiseGain.gain.setValueAtTime(0.4, ctx.currentTime);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);

    noise.start(ctx.currentTime);
    noise.stop(ctx.currentTime + 0.5);

    // نغمة عالية مصاحبة
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.connect(oscGain);
    oscGain.connect(ctx.destination);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(1200, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.5);

    oscGain.gain.setValueAtTime(0.2, ctx.currentTime);
    oscGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.5);
  } catch (e) { }
}

/**
 * صوت "قلب" ناعم - عند ظهور القلوب
 */
export function playHeartSound() {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, ctx.currentTime);
    osc.frequency.setValueAtTime(550, ctx.currentTime + 0.05);
    osc.frequency.setValueAtTime(440, ctx.currentTime + 0.1);

    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.25);
  } catch (e) { }
}

/**
 * لحن عيد الميلاد - يعزف عند تحميل الصفحة
 */
export function playBirthdayMelody() {
  try {
    const ctx = getAudioContext();

    // نوتات لحن Happy Birthday مبسط
    const melody = [
      { freq: 264, dur: 0.3, time: 0 },      // C
      { freq: 264, dur: 0.15, time: 0.35 },  // C
      { freq: 297, dur: 0.45, time: 0.55 },  // D
      { freq: 264, dur: 0.45, time: 1.05 },  // C
      { freq: 352, dur: 0.45, time: 1.55 },  // F
      { freq: 330, dur: 0.9, time: 2.05 },   // E
      { freq: 264, dur: 0.3, time: 3.1 },    // C
      { freq: 264, dur: 0.15, time: 3.45 },  // C
      { freq: 297, dur: 0.45, time: 3.65 },  // D
      { freq: 264, dur: 0.45, time: 4.15 },  // C
      { freq: 396, dur: 0.45, time: 4.65 },  // G
      { freq: 352, dur: 0.9, time: 5.15 },   // F
    ];

    melody.forEach(({ freq, dur, time }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      filter.type = 'lowpass';
      filter.frequency.value = 2000;

      osc.type = 'triangle';
      osc.frequency.value = freq;

      gain.gain.setValueAtTime(0, ctx.currentTime + time);
      gain.gain.linearRampToValueAtTime(0.2, ctx.currentTime + time + 0.02);
      gain.gain.setValueAtTime(0.2, ctx.currentTime + time + dur - 0.05);
      gain.gain.linearRampToValueAtTime(0, ctx.currentTime + time + dur);

      osc.start(ctx.currentTime + time);
      osc.stop(ctx.currentTime + time + dur + 0.05);
    });
  } catch (e) { }
}

/**
 * صوت نقر الكعكة - مع صدى
 */
export function playCakeTap() {
  try {
    const ctx = getAudioContext();

    // نغمتان معاً لصوت ممتع
    [523.25, 659.25].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.type = 'sine';
      osc.frequency.value = freq;

      gain.gain.setValueAtTime(0.2, ctx.currentTime + i * 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4 + i * 0.03);

      osc.start(ctx.currentTime + i * 0.03);
      osc.stop(ctx.currentTime + 0.5);
    });
  } catch (e) { }
}

/**
 * مقياس الصوت - لكتم/تشغيل الأصوات
 */
let isMuted = false;

export function toggleMute() {
  isMuted = !isMuted;
  return isMuted;
}

export function getIsMuted() {
  return isMuted;
}

// تغليف كل الدوال للتحقق من الكتم
const originalFunctions = {
  playSoftPing,
  playSparkle,
  playCelebration,
  playFirework,
  playHeartSound,
  playBirthdayMelody,
  playCakeTap,
};

// Hook للاستخدام في المكونات
export function useSoundEffects() {
  const play = (soundFn, ...args) => {
    if (!isMuted) soundFn(...args);
  };

  return {
    playSoftPing: (...args) => play(playSoftPing, ...args),
    playSparkle: (...args) => play(playSparkle, ...args),
    playCelebration: (...args) => play(playCelebration, ...args),
    playFirework: (...args) => play(playFirework, ...args),
    playHeartSound: (...args) => play(playHeartSound, ...args),
    playBirthdayMelody: (...args) => play(playBirthdayMelody, ...args),
    playCakeTap: (...args) => play(playCakeTap, ...args),
    toggleMute,
    getIsMuted,
  };
}
