import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const LETTER_TEXT =
  "Nuv naa life lo entha important oh nen cheppalenu. With you, I feel safe, calm, and understood. You're not just someone I love — you're my best friend, my support, my everything. Nuvvu naa life lo ochaka 'home' ane feeling oka person lo kooda untadhi ani telisindhi. I won’t promise perfect words or big lines, but I’ll promise this: I’m here, I’m yours, and I’m not going anywhere. NUVVU NAAKU KAAAAVAAALIIIIIIII. I love you so much bangaaram! 💖";

function useTypewriter(text, isActive, speed = 40) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!isActive) return;
    setDisplayed('');
    setDone(false);
    let i = 0;
    const id = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(id);
        setDone(true);
      }
    }, speed);
    return () => clearInterval(id);
  }, [isActive, text, speed]);

  return { displayed, done };
}

export default function LoveLetter() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-20%' });
  const { displayed, done } = useTypewriter(LETTER_TEXT, isInView);

  return (
    <section
      className="relative min-h-[100dvh] w-full flex items-center justify-center py-12 pb-24 px-4 overflow-hidden"
      id="letter"
      style={{ background: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd0 100%)' }}
    >
      <div className="absolute top-10 right-10 text-4xl opacity-20 bounce">🩷</div>
      <div className="absolute bottom-20 left-10 text-5xl opacity-20 wiggle">💕</div>
      <div className="absolute top-1/2 left-4 text-4xl opacity-20 float-char">💖</div>
      <div className="absolute bottom-10 left-1/3 text-3xl opacity-20 side-bob">💗</div>

      <div ref={ref} className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-sm font-bold tracking-widest uppercase text-[#e91e8c] mb-6 block"
          style={{ fontFamily: 'Nunito, sans-serif' }}
        >
          A Note Just For You 💖
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="text-5xl md:text-7xl font-black text-[#6b3a4d] mb-14"
          style={{ fontFamily: 'Pacifico, cursive' }}
        >
          My Love <span className="text-[#e91e8c]">Letter</span>
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="pink-card relative overflow-visible mt-16"
        >

          <div className="p-10 md:p-14 pt-16 text-left relative z-10">
            <p
              className="text-xl md:text-2xl text-[#6b3a4d] leading-relaxed"
              style={{ fontFamily: 'Dancing Script, cursive', fontWeight: 600, fontSize: '1.75rem' }}
            >
              {displayed}
              {!done && (
                <span className="tw-cursor inline-block" />
              )}
            </p>

            {done && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mt-8 text-right text-[#e91e8c] text-2xl"
                style={{ fontFamily: 'Pacifico, cursive' }}
              >
                Your chettha fellow forever 💕
              </motion.p>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
