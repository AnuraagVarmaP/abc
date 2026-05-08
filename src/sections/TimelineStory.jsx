import { motion } from 'framer-motion';

export default function TimelineStory({ card }) {
  if (!card) return null;

  return (
    <section className="min-h-[100dvh] w-full flex items-center justify-center relative py-12 px-2 md:px-6 overflow-y-auto"
      style={{ background: 'linear-gradient(180deg, #fce4ec 0%, #fff0f5 50%, #fce4ec 100%)' }}>
      
      <div className="absolute top-10 right-10 text-4xl opacity-20 bounce">💖</div>
      <div className="absolute bottom-20 left-10 text-5xl opacity-20 wiggle">💕</div>

      <div className="relative z-10 w-full max-w-4xl flex flex-col items-center pb-24">
        
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-5xl font-black text-[#e91e8c]" style={{ fontFamily: 'Pacifico, cursive' }}>
            Our Journey
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, type: 'spring' }}
          className="w-full bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row relative"
          style={{ border: '3px solid #f8bbd0' }}
        >
          <div className="w-full md:w-1/2 relative h-64 md:h-96">
            <img src={card.image} alt={card.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#e91e8c]/30 to-transparent" />
            <div className="absolute bottom-4 left-4 bg-white/80 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-bold text-[#e91e8c]">
              {card.tag}
            </div>
          </div>

          <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-[#fff0f5] relative">
            <span className="text-6xl absolute top-4 right-4 opacity-10">{card.emoji}</span>
            
            <span className="text-sm font-black tracking-widest uppercase text-[#f06292] mb-2" style={{ fontFamily: 'Nunito, sans-serif' }}>
              {card.month}
            </span>
            
            <h3 className="text-3xl text-[#6b3a4d] mb-4 font-black" style={{ fontFamily: 'Nunito, sans-serif' }}>
              {card.title}
            </h3>
            
            <div className="w-12 h-1.5 rounded-full mb-6 bg-[#e91e8c]" />
            
            <p className="text-[#c2548a] leading-relaxed font-semibold text-lg" style={{ fontFamily: 'Nunito, sans-serif' }}>
              {card.description}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
