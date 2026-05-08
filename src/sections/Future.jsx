import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import FloatingHearts from '../components/FloatingHearts';

function CountdownCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.6 }}
      className="pink-card px-10 py-8 inline-flex flex-col items-center gap-2 mt-12 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#f8bbd0] to-transparent rounded-full -translate-y-1/2 translate-x-1/2 opacity-50" />
      
      <span className="text-[#e91e8c] text-4xl mb-2 heartbeat">🩷</span>
      <p
        className="text-[#6b3a4d] text-2xl md:text-3xl font-black tracking-wide"
        style={{ fontFamily: 'Nunito, sans-serif' }}
      >
        Year 1 Loading...
      </p>
      <p className="text-[#e91e8c] font-bold text-sm tracking-widest uppercase" style={{ fontFamily: 'Nunito, sans-serif' }}>
        Forever to go 💖
      </p>
    </motion.div>
  );
}

export default function Future() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-20%' });

  return (
    <section className="relative min-h-[100dvh] w-full flex items-center justify-center overflow-hidden py-12 pb-24" id="future"
      style={{ background: 'linear-gradient(135deg, #fff0f5 0%, #fce4ec 50%, #f8bbd0 100%)' }}>
      
      <FloatingHearts count={35} />

      <div className="absolute top-20 left-20 w-48 h-48 bg-white/40 rounded-full blur-xl pointer-events-none float-char" />
      <div className="absolute bottom-20 right-20 w-64 h-64 bg-[#f48fb1]/30 rounded-full blur-2xl pointer-events-none float-char" style={{ animationDelay: '1s' }} />

      <div ref={ref} className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center">

        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-sm font-bold tracking-widest uppercase text-[#e91e8c] mb-6 block"
          style={{ fontFamily: 'Nunito, sans-serif' }}
        >
          Our Next Chapter 💖
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.15, ease: [0.2, 0.8, 0.4, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-black text-[#6b3a4d] leading-tight mb-6"
          style={{ fontFamily: 'Pacifico, cursive' }}
        >
          The Best Is Yet <br />
          <span className="text-[#e91e8c]">To Come 🩷</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="text-[#c2548a] text-lg font-semibold max-w-lg mx-auto leading-relaxed mb-4"
          style={{ fontFamily: 'Nunito, sans-serif' }}
        >
          11 months down, and a lifetime left to explore together. Every day with you is my new favorite day. 💕
        </motion.p>

        <CountdownCard />
      </div>
    </section>
  );
}
