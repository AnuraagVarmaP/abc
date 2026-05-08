import { useRef, useState, useCallback } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import FloatingHearts from '../components/FloatingHearts';

const COLORS = ['#e91e8c', '#f06292', '#f8bbd0', '#ff9fd4', '#fce4ec', '#fff0f5'];

function launchConfetti() {
  const count = 200;
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    const size = Math.random() * 10 + 6;
    const isCircle = Math.random() > 0.4;
    el.style.cssText = `
      left: ${Math.random() * 100}vw;
      width: ${size}px;
      height: ${isCircle ? size : size * 0.5}px;
      border-radius: ${isCircle ? '50%' : '4px'};
      background: ${COLORS[Math.floor(Math.random() * COLORS.length)]};
      animation-duration: ${Math.random() * 2.5 + 2}s;
      animation-delay: ${Math.random() * 0.8}s;
      transform: rotate(${Math.random() * 360}deg);
    `;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 5000);
  }
}

export default function FinalSurprise() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-20%' });
  const [revealed, setRevealed] = useState(false);
  const [buttonClicked, setButtonClicked] = useState(false);

  const handleReveal = useCallback(() => {
    if (buttonClicked) return;
    setButtonClicked(true);
    launchConfetti();
    setTimeout(() => setRevealed(true), 800);
  }, [buttonClicked]);

  return (
    <section
      className="relative min-h-[100dvh] w-full flex items-center justify-center overflow-hidden py-12 pb-24"
      id="surprise"
      style={{ background: 'linear-gradient(180deg, #f8bbd0 0%, #ffc1e3 50%, #f06292 100%)' }}
    >
      <FloatingHearts count={30} />

      <div ref={ref} className="relative z-10 text-center px-6 max-w-3xl mx-auto flex flex-col items-center">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight mb-12 drop-shadow-md"
          style={{ fontFamily: 'Pacifico, cursive' }}
        >
          Just One More <br/>
          <span className="text-[#6b3a4d]">Surprise 💖</span>
        </motion.h2>

        {!revealed && (
          <motion.button
            id="surprise-btn"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleReveal}
            disabled={buttonClicked}
            className="relative group px-12 py-5 rounded-full text-white font-bold tracking-wide text-lg overflow-hidden shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, #e91e8c, #ff6fc8)',
              fontFamily: 'Nunito, sans-serif',
              boxShadow: '0 8px 30px rgba(233,30,140,0.5)',
            }}
          >
            <span className="relative z-10 flex items-center gap-3">
              {buttonClicked ? '💖 Opening...' : '💕 Tap To Open 💕'}
            </span>
          </motion.button>
        )}

        <AnimatePresence>
          {revealed && (
            <motion.div
              key="message"
              initial={{ opacity: 0, scale: 0.5, y: 50, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
              transition={{ duration: 1, type: 'spring', bounce: 0.4 }}
              className="glow-border rounded-3xl mt-8"
              style={{ borderRadius: '24px' }}
            >
              <div
                className="bg-white rounded-3xl p-10 md:p-14 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#e91e8c] to-[#ff9fd4]" />

                <h3 className="text-4xl text-[#e91e8c] mb-6 font-black" style={{ fontFamily: 'Pacifico, cursive' }}>
                  I Love You! 🩷
                </h3>

                <p
                  className="text-xl md:text-2xl text-[#6b3a4d] font-bold leading-relaxed mb-8 relative z-10"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                >
                  Nuvvu naa life lo chala precious ra... nuvvu naa heart lo permanent ga untaav, undipovaa alane pleaachee bangaalam 💖 Happy 11 Months Anniversary to my everything! 💕
                </p>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={launchConfetti}
                  className="mt-4 text-white font-bold rounded-full px-8 py-3 transition-colors duration-300"
                  style={{ background: '#f06292', fontFamily: 'Nunito, sans-serif' }}
                >
                  💖 More Love!
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-0 right-0 text-center"
      >
        <p className="text-white font-bold text-xs tracking-widest uppercase" style={{ fontFamily: 'Nunito, sans-serif' }}>
          Made with 💖 for our 11 Months Anniversary
        </p>
      </motion.div>
    </section>
  );
}
