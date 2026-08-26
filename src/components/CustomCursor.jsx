import React, { useEffect, useState, useRef } from 'react';
import { soundFx } from '../utils/audioSynth';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [sparks, setSparks] = useState([]);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only enable on devices with fine pointer (mouse/trackpad)
    if (!window.matchMedia('(pointer: fine)').matches) {
      return;
    }

    setVisible(true);
    document.body.classList.add('custom-cursor-active');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let animId;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      // Check contextual cursor attributes
      const target = e.target.closest('a, button, input, textarea, [data-cursor], [role="button"]');
      if (target) {
        setIsHovered(true);
        const text = target.getAttribute('data-cursor') || (target.tagName === 'A' ? 'OPEN' : target.tagName === 'BUTTON' ? 'CLICK' : '');
        setCursorText(text);
      } else {
        setIsHovered(false);
        setCursorText('');
      }
    };

    const onMouseDown = (e) => {
      setIsClicked(true);
      soundFx.playClick();

      // Spawn spark explosion
      const newSparks = Array.from({ length: 6 }).map((_, i) => ({
        id: Date.now() + i,
        x: e.clientX,
        y: e.clientY,
        angle: (i * 60 * Math.PI) / 180 + (Math.random() - 0.5) * 0.4,
        speed: 2 + Math.random() * 3,
        color: i % 2 === 0 ? '#57E8C9' : '#E58E4E',
      }));

      setSparks((prev) => [...prev.slice(-18), ...newSparks]);
    };

    const onMouseUp = () => {
      setIsClicked(false);
    };

    // Smooth trailing animation loop
    const loop = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      animId = requestAnimationFrame(loop);
    };

    loop();

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      cancelAnimationFrame(animId);
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, []);

  // Clean up old sparks
  useEffect(() => {
    if (sparks.length > 0) {
      const timer = setTimeout(() => {
        setSparks((prev) => prev.filter((s) => Date.now() - s.id < 500));
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [sparks]);

  if (!visible) return null;

  return (
    <>
      {/* Center Cyan Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[99999] -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          className={`w-2 h-2 rounded-full transition-transform duration-100 ${
            isClicked ? 'scale-150 bg-[#E58E4E]' : 'bg-[#57E8C9]'
          } shadow-[0_0_10px_2px_rgba(87,232,201,0.6)]`}
        />
      </div>

      {/* Trailing Glowing Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[99998] -translate-x-1/2 -translate-y-1/2 will-change-transform flex items-center justify-center"
      >
        <div
          className={`rounded-full border transition-all duration-200 flex items-center justify-center ${
            isHovered
              ? 'w-14 h-14 border-[#57E8C9] bg-[#57E8C9]/10 scale-110 shadow-[0_0_20px_rgba(87,232,201,0.3)]'
              : isClicked
              ? 'w-9 h-9 border-[#E58E4E] scale-90'
              : 'w-10 h-10 border-[#E58E4E]/50'
          }`}
        >
          {cursorText && (
            <span className="text-[9px] font-mono font-bold tracking-widest text-[#57E8C9] uppercase animate-pulse">
              {cursorText}
            </span>
          )}
        </div>
      </div>

      {/* Click Spark Bursts */}
      {sparks.map((spark) => {
        const distance = (Date.now() - spark.id) * 0.12 * spark.speed;
        const dx = Math.cos(spark.angle) * distance;
        const dy = Math.sin(spark.angle) * distance;
        return (
          <div
            key={spark.id}
            className="fixed top-0 left-0 pointer-events-none z-[99997] rounded-full animate-ping"
            style={{
              transform: `translate3d(${spark.x + dx}px, ${spark.y + dy}px, 0)`,
              width: '4px',
              height: '4px',
              backgroundColor: spark.color,
              boxShadow: `0 0 6px ${spark.color}`,
            }}
          />
        );
      })}
    </>
  );
}
