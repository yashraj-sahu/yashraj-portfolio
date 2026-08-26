import React, { useState, useEffect } from 'react';
import { ArrowUp, Heart, Terminal, Sparkles, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { soundFx } from '../utils/audioSynth';

export default function Footer() {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toUTCString().replace('GMT', 'UTC'));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    soundFx.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#172332] bg-[#070A0E] py-12 px-4 sm:px-6 lg:px-12 relative z-10 font-mono text-xs text-[#8E9EA9]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Brand & Engineering Note */}
        <div className="space-y-1 text-center md:text-left">
          <div className="text-[#EDF4F8] font-bold text-sm flex items-center justify-center md:justify-start gap-2">
            <span>Yashraj Kumar Sahu</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#57E8C9] animate-pulse" />
          </div>
          <p className="text-[#6B7D90] text-xs">
            Computer Science &amp; Engineering | Lovely Professional University
          </p>
        </div>

        {/* Center: Live UTC Clock & System Metric */}
        <div className="text-center bg-[#0E1520] px-4 py-2 rounded-lg border border-[#1A283A] text-[11px] text-[#57E8C9]">
          <span className="text-[#6B7D90] mr-2">SYS_TIME:</span>
          <span>{timeStr || 'INITIALIZING...'}</span>
        </div>

        {/* Right: Back to top & Socials */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <a
              href="https://github.com/Yashraj-sahu"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-md hover:bg-[#141E2B] text-[#8E9EA9] hover:text-[#57E8C9] transition-colors"
              title="GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com/in/yashrajsahu"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-md hover:bg-[#141E2B] text-[#8E9EA9] hover:text-[#57E8C9] transition-colors"
              title="LinkedIn"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href="mailto:yashrajsahu@gmail.com"
              className="p-2 rounded-md hover:bg-[#141E2B] text-[#8E9EA9] hover:text-[#E58E4E] transition-colors"
              title="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          <button
            onClick={scrollToTop}
            onMouseEnter={() => soundFx.playHover()}
            className="p-2 rounded-lg bg-[#0E1520] hover:bg-[#57E8C9]/20 border border-[#1E2D3E] hover:border-[#57E8C9]/40 text-[#EDF4F8] hover:text-[#57E8C9] transition-all flex items-center gap-1.5 cursor-pointer shadow-md"
            title="Scroll to top"
            data-cursor="TOP"
          >
            <ArrowUp className="w-4 h-4" />
            <span className="text-[11px] font-bold hidden sm:inline">Top</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-[#121B26] text-center text-[11px] text-[#505F6C]">
        © {new Date().getFullYear()} Yashraj Kumar Sahu. Engineered with React 19, Three.js &amp; Tailwind CSS.
      </div>
    </footer>
  );
}
