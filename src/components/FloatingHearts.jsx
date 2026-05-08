import { useEffect, useRef } from 'react';

const HEART_EMOJIS = ['💖', '💗', '💕', '🩷', '💓', '💝', '✨', '🌸'];

export default function FloatingHearts({ count = 20 }) {
  const ref = useRef(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    const els = [];

    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      const emoji = HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)];
      const size = Math.random() * 22 + 12;
      const duration = Math.random() * 12 + 8;
      const delay = Math.random() * 10;
      const left = Math.random() * 100;

      el.className = 'floating-heart';
      el.textContent = emoji;
      el.style.cssText = `
        left: ${left}%;
        bottom: -${size * 2}px;
        font-size: ${size}px;
        animation-duration: ${duration}s;
        animation-delay: ${delay}s;
        opacity: 0.75;
        filter: drop-shadow(0 0 4px rgba(233,30,140,0.3));
      `;
      container.appendChild(el);
      els.push(el);
    }

    return () => els.forEach((e) => e.remove());
  }, [count]);

  return (
    <div
      ref={ref}
      className="absolute inset-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    />
  );
}
