import { motion } from 'framer-motion';

export default function Reasons({ item }) {
  if (!item) return null;

  return (
    <section className="min-h-[100dvh] w-full flex items-center justify-center relative overflow-hidden py-12 px-4"
      style={{ background: 'linear-gradient(180deg, #f8bbd0 0%, #fff0f5 100%)' }}>

      <div className="absolute inset-0 pointer-events-none opacity-40" 
        style={{ backgroundImage: 'radial-gradient(#f48fb1 2px, transparent 2px)', backgroundSize: '40px 40px' }} />

      <div className="relative z-10 w-full max-w-md flex flex-col items-center">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: 'spring', bounce: 0.5, duration: 0.6 }}
          className="w-full rounded-3xl p-8 md:p-10 text-center flex flex-col items-center shadow-2xl relative bg-white pb-16"
          style={{ border: `4px solid ${item.color || '#fce4ec'}` }}
        >
          <div className="w-20 h-20 rounded-full flex items-center justify-center text-4xl mb-6 bg-[#fff0f5] shadow-inner">
            {item.emoji}
          </div>

          <h3 className="text-3xl font-black text-[#e91e8c] mb-4" style={{ fontFamily: 'Nunito, sans-serif' }}>
            {item.title}
          </h3>
          
          <p className="text-[#6b3a4d] font-bold text-lg md:text-xl leading-relaxed mb-4" style={{ fontFamily: 'Nunito, sans-serif' }}>
            {item.text}
          </p>

        </motion.div>
      </div>
    </section>
  );
}
