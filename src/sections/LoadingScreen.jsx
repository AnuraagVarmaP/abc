import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  const [phase, setPhase] = useState(0);
  const [exit, setExit] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 1400);
    const t2 = setTimeout(() => setPhase(2), 2800);
    const t3 = setTimeout(() => setExit(true), 3800);
    const t4 = setTimeout(() => onComplete(), 4800);
    return () => [t1, t2, t3, t4].forEach(clearTimeout);
  }, [onComplete]);

  const messages = ['11 Months of Us 💖', 'Happy Anniversary!'];

  return (
    <AnimatePresence>
      {!exit && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: 'linear-gradient(160deg, #fce4ec 0%, #f8bbd0 40%, #fce4ec 100%)' }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
        >
          {['💕','💖','🩷','💕','💗','💖','💕'].map((s, i) => (
            <span
              key={i}
              className="absolute text-2xl sparkle"
              style={{
                left: `${10 + i * 13}%`,
                top: `${10 + (i % 3) * 25}%`,
                animationDelay: `${i * 0.3}s`,
              }}
            >
              {s}
            </span>
          ))}

          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.2, 0.8, 0.4, 1] }}
            className="text-8xl heartbeat"
          >
            💖
          </motion.div>

          <div className="mt-8 text-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={phase}
                initial={{ opacity: 0, y: 24, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -16, scale: 0.95 }}
                transition={{ duration: 0.6 }}
                className="font-display text-4xl md:text-6xl"
                style={{
                  fontFamily: 'Pacifico, cursive',
                  background: 'linear-gradient(135deg, #e91e8c, #ff6fc8)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {messages[Math.min(phase, 1)]}
              </motion.p>
            </AnimatePresence>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ delay: 2.2, duration: 0.8 }}
              className="mt-3 text-sm tracking-widest text-[#c2548a]"
              style={{ fontFamily: 'Nunito, sans-serif' }}
            >
              11 months of love 🩷
            </motion.p>
          </div>

          <motion.div
            className="absolute bottom-0 left-0 h-1.5 rounded-full"
            style={{ background: 'linear-gradient(90deg, #e91e8c, #ff9fd4)' }}
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 4, ease: 'easeInOut' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
