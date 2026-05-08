import { motion } from 'framer-motion';
import FloatingHearts from '../components/FloatingHearts';

export default function Hero() {
  return (
    <section
      className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center overflow-hidden pb-16 pt-8"
      id="hero"
      style={{ background: 'linear-gradient(170deg, #fff0f5 0%, #fce4ec 40%, #f8bbd0 70%, #fce4ec 100%)' }}
    >
      <FloatingHearts count={22} />

      <div className="absolute top-0 right-0 w-80 h-80 rounded-full opacity-30 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #f06292 0%, transparent 70%)', transform: 'translate(40%, -40%)' }} />
      <div className="absolute bottom-10 left-0 w-64 h-64 rounded-full opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #e91e8c 0%, transparent 70%)', transform: 'translate(-40%, 0)' }} />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center">

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.2, 0.8, 0.4, 1] }}
          className="mb-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-white"
          style={{ background: 'linear-gradient(135deg, #e91e8c, #ff6fc8)', boxShadow: '0 4px 20px rgba(233,30,140,0.35)', fontFamily: 'Nunito, sans-serif' }}
        >
          Happy 11 Months Anniversary!
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.2, 0.8, 0.4, 1] }}
          className="text-6xl md:text-8xl lg:text-9xl mb-4 leading-tight"
          style={{ fontFamily: 'Pacifico, cursive', background: 'linear-gradient(135deg, #e91e8c, #ff6fc8, #f06292)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
        >
          Our Story 💖
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="text-lg md:text-xl text-[#c2548a] max-w-lg mx-auto mb-10 leading-relaxed"
          style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 600 }}
        >
          11 months of love, laughter, and the most beautiful memories. Here's to us, forever. 💖
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-wrap justify-center gap-4 mt-8"
        >
          {[
            { n: '11', label: 'Months Together', emoji: '💕' },
            { n: '∞', label: 'Memories Made', emoji: '💕' },
            { n: '1', label: 'Beautiful Us', emoji: '💖' },
          ].map((s) => (
            <div
              key={s.n}
              className="glass-pink rounded-2xl px-6 py-4 text-center min-w-[100px]"
            >
              <div className="text-xl mb-0.5">{s.emoji}</div>
              <div className="text-2xl font-black text-[#e91e8c]" style={{ fontFamily: 'Nunito, sans-serif' }}>{s.n}</div>
              <div className="text-xs text-[#c2548a] font-semibold">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
