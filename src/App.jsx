import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import { timelineCards, loveReasons } from './data/images';

import LoadingScreen from './sections/LoadingScreen';
import Hero from './sections/Hero';
import TimelineStory from './sections/TimelineStory';
import LoveLetter from './sections/LoveLetter';
import Reasons from './sections/Reasons';
import Future from './sections/Future';
import FinalSurprise from './sections/FinalSurprise';

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const SLIDES = [
    { type: 'hero', component: Hero },
    ...timelineCards.map(card => ({ type: 'timeline', component: TimelineStory, props: { card } })),
    { type: 'letter', component: LoveLetter },
    ...loveReasons.map(reason => ({ type: 'reason', component: Reasons, props: { item: reason } })),
    { type: 'future', component: Future },
    { type: 'surprise', component: FinalSurprise }
  ];

  const CurrentSlideData = SLIDES[currentSlide];
  const CurrentComponent = CurrentSlideData.component;

  const handleNext = () => {
    if (currentSlide < SLIDES.length - 1) setCurrentSlide(curr => curr + 1);
  };

  const handlePrev = () => {
    if (currentSlide > 0) setCurrentSlide(curr => curr - 1);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  return (
    <>
      <LoadingScreen onComplete={() => setLoaded(true)} />

      <AnimatePresence mode="wait">
        {loaded && (
          <motion.main
            key="story-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="w-screen h-[100dvh] overflow-hidden relative"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: 50, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -50, scale: 0.98 }}
                transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                className="w-full h-full absolute inset-0 overflow-y-auto"
              >
                <CurrentComponent {...(CurrentSlideData.props || {})} />
              </motion.div>
            </AnimatePresence>

            {/* Global Story Navigation Controls */}
            <div className="fixed bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 md:gap-6 glass-pink px-4 md:px-6 py-2.5 md:py-3 rounded-full shadow-xl">
              <button
                onClick={handlePrev}
                disabled={currentSlide === 0}
                className="text-xl md:text-2xl hover:scale-125 transition-transform disabled:opacity-30 disabled:hover:scale-100"
              >
                ⬅️
              </button>
              
              <div className="text-[#e91e8c] font-black text-sm" style={{ fontFamily: 'Nunito, sans-serif' }}>
                {currentSlide + 1} / {SLIDES.length}
              </div>

              <button
                onClick={handleNext}
                disabled={currentSlide === SLIDES.length - 1}
                className="text-xl md:text-2xl hover:scale-125 transition-transform disabled:opacity-30 disabled:hover:scale-100"
              >
                ➡️
              </button>
            </div>
          </motion.main>
        )}
      </AnimatePresence>
    </>
  );
}
