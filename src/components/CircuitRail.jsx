import React, { useEffect, useState } from 'react';
import { soundFx } from '../utils/audioSynth';

export default function CircuitRail({ sections = [], activeSection = '' }) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = Math.min(Math.max(window.scrollY / totalHeight, 0), 1);
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    soundFx.playClick();
    const el = document.getElementById(id);
    if (el) {
      const navHeight = 70;
      const targetPosition =
        el.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({
        top: Math.max(0, targetPosition),
        behavior: 'smooth',
      });
    }
  };

  return (
    <aside
      className="fixed left-0 top-0 bottom-0 w-[58px] z-40 hidden xl:flex flex-col items-center justify-between py-24 pointer-events-none select-none"
      aria-label="Navigation Rail"
    >
      {/* Background Vertical Circuit Trace */}
      <div className="absolute top-16 bottom-16 left-1/2 -translate-x-1/2 w-[2px] bg-[#16212E] rounded-full overflow-hidden">
        {/* Glowing Progress Fill */}
        <div
          className="w-full bg-gradient-to-b from-[#57E8C9] via-[#E58E4E] to-[#9D7BFF] rounded-full transition-all duration-150 shadow-[0_0_8px_rgba(87,232,201,0.5)]"
          style={{ height: `${scrollProgress * 100}%` }}
        />
      </div>

      {/* Nodes for each section */}
      <div className="relative z-10 flex flex-col justify-between h-full w-full items-center">
        {sections.map((sec, idx) => {
          const isActive = activeSection === sec.id;
          const nodePosition = sections.length > 1 ? idx / (sections.length - 1) : 0;
          const isPassed = scrollProgress >= nodePosition - 0.05;

          return (
            <div
              key={sec.id}
              className="group relative flex items-center justify-center pointer-events-auto cursor-pointer"
              onClick={() => scrollToSection(sec.id)}
              onMouseEnter={() => soundFx.playHover()}
              data-cursor="GOTO"
            >
              {/* Circuit Milestone Node */}
              <div
                className={`w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${
                  isActive
                    ? 'w-4 h-4 border-[#57E8C9] bg-[#57E8C9] shadow-[0_0_12px_#57E8C9] scale-125'
                    : isPassed
                    ? 'border-[#E58E4E] bg-[#0E1520]'
                    : 'border-[#2C3B4E] bg-[#070A0E] group-hover:border-[#57E8C9]'
                }`}
              >
                {isActive && <div className="w-1.5 h-1.5 rounded-full bg-[#070A0E] animate-ping" />}
              </div>

              {/* Hover Section Label Tooltip */}
              <div className="absolute left-10 opacity-0 -translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none whitespace-nowrap bg-[#0E1520] border border-[#223347] px-2.5 py-1 rounded shadow-xl flex items-center gap-2">
                <span className="text-[10px] font-mono text-[#57E8C9] font-semibold">
                  0{idx + 1}
                </span>
                <span className="text-xs font-mono text-[#EDF4F8] font-medium tracking-wide">
                  {sec.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
