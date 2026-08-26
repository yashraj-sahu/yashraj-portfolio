import React, { useState, useEffect } from 'react';
import {
  Volume2,
  VolumeX,
  Sparkles,
  FileText,
  Menu,
  X,
} from 'lucide-react';
import { soundFx } from '../utils/audioSynth';

export default function Navbar({
  activeSection = 'home',
  setActiveSection,
  bgMode = 'constellation',
  setBgMode,
  onOpenResume,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [isMuted, setIsMuted] = useState(soundFx.isMuted());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    const unsubscribe = soundFx.subscribe((muted) => {
      setIsMuted(muted);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      unsubscribe();
    };
  }, []);

  const toggleSound = () => {
    const nextMuted = soundFx.toggleMute();
    setIsMuted(nextMuted);

    if (!nextMuted) {
      soundFx.playSuccess();
    }
  };

  const cycleBgMode = () => {
    soundFx.playClick();

    const modes = ['constellation', 'waves', 'starfield'];
    const nextIndex =
      (modes.indexOf(bgMode) + 1) % modes.length;

    setBgMode(modes[nextIndex]);
  };

  // Employer-focused navigation
  // IoT Simulator is part of Projects, so it is not a separate nav item.
  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#education', label: 'Education' },
    { href: '#certificates', label: 'Certificates' },
    { href: '#contact', label: 'Contact' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();

    soundFx.playClick();
    setMobileMenuOpen(false);

    const sectionId = href.replace('#', '');
    if (setActiveSection) {
      setActiveSection(sectionId);
    }

    const target = document.querySelector(href);

    if (target) {
      const navHeight = 70;
      const targetPosition =
        target.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({
        top: Math.max(0, targetPosition),
        behavior: 'smooth',
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#070A0E]/85 backdrop-blur-xl border-b border-[#1A2636] py-3.5 shadow-2xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center gap-2 group cursor-pointer"
          onMouseEnter={() => soundFx.playHover()}
          data-cursor="HOME"
        >
          <div className="w-8 h-8 rounded bg-gradient-to-br from-[#57E8C9] to-[#E58E4E] p-[1px] flex items-center justify-center shadow-[0_0_12px_rgba(87,232,201,0.3)] group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#070A0E] rounded flex items-center justify-center">
              <span className="font-mono text-xs font-bold text-[#57E8C9] tracking-tighter">
                YS
              </span>
            </div>
          </div>

          <div className="font-mono font-bold text-sm tracking-tight text-[#EDF4F8] flex items-center">
            yashraj
            <span className="text-[#57E8C9]">.</span>
            sahu

            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#57E8C9] ml-1.5 animate-pulse" />
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => {
            const isActive =
              activeSection === link.href.replace('#', '');

            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                onMouseEnter={() => soundFx.playHover()}
                className={`px-3 py-1.5 rounded-md font-mono text-xs tracking-wider transition-all duration-200 relative ${
                  isActive
                    ? 'text-[#57E8C9] font-semibold bg-[#57E8C9]/10'
                    : 'text-[#8E9EA9] hover:text-[#EDF4F8] hover:bg-[#141E2B]/50'
                }`}
                data-cursor="NAV"
              >
                {link.label}

                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#57E8C9] rounded-full shadow-[0_0_8px_#57E8C9]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="hidden sm:flex items-center gap-2.5">

          {/* Background Mode Switcher */}
          <button
            onClick={cycleBgMode}
            onMouseEnter={() => soundFx.playHover()}
            className="px-2.5 py-1.5 rounded-md bg-[#0E1520] border border-[#1E2D3E] hover:border-[#57E8C9]/50 text-xs font-mono text-[#8E9EA9] hover:text-[#57E8C9] transition-all flex items-center gap-1.5 shadow-inner"
            title={`Current background mode: ${bgMode}. Click to switch.`}
            data-cursor="3D MODE"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#57E8C9]" />

            <span className="capitalize">
              {bgMode}
            </span>
          </button>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            onMouseEnter={() => soundFx.playHover()}
            className={`p-2 rounded-md border transition-all ${
              isMuted
                ? 'bg-[#0E1520] border-[#1E2D3E] text-[#505F6C] hover:text-[#8E9EA9]'
                : 'bg-[#57E8C9]/10 border-[#57E8C9]/40 text-[#57E8C9] shadow-[0_0_10px_rgba(87,232,201,0.2)]'
            }`}
            title={
              isMuted
                ? 'Unmute UI Sound FX'
                : 'Mute UI Sound FX'
            }
            data-cursor="SFX"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>

          {/* Resume */}
          <button
            onClick={() => {
              soundFx.playModalOpen();
              onOpenResume();
            }}
            onMouseEnter={() => soundFx.playHover()}
            className="px-3.5 py-1.5 rounded-md bg-gradient-to-r from-[#E58E4E] to-[#F5C042] text-[#070A0E] font-mono text-xs font-bold hover:brightness-110 transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(229,142,78,0.25)] hover:scale-[1.02]"
            data-cursor="RESUME"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>CV / Resume</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">

          {/* Mobile Sound */}
          <button
            onClick={toggleSound}
            className={`p-2 rounded-md border ${
              isMuted
                ? 'border-[#1E2D3E] text-[#505F6C]'
                : 'border-[#57E8C9]/40 text-[#57E8C9]'
            }`}
            aria-label="Toggle sound"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>

          {/* Mobile Menu */}
          <button
            onClick={() => {
              soundFx.playClick();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="p-2 rounded-md bg-[#0E1520] border border-[#1E2D3E] text-[#EDF4F8]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0A0E14] border-b border-[#1A2636] px-6 py-6 space-y-3">

          <div className="grid grid-cols-2 gap-2 pb-4 border-b border-[#1A2636]">

            {/* Mobile Background Mode */}
            <button
              onClick={cycleBgMode}
              className="py-2 px-3 rounded bg-[#0E1520] border border-[#1E2D3E] text-xs font-mono text-[#57E8C9] flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                3D: {bgMode}
              </span>
            </button>

            {/* Mobile Resume */}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                soundFx.playModalOpen();
                onOpenResume();
              }}
              className="py-2 px-3 rounded bg-[#E58E4E] text-[#070A0E] font-mono text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>View Resume</span>
            </button>
          </div>

          {/* Mobile Navigation */}
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const isActive =
                activeSection === link.href.replace('#', '');

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) =>
                    handleNavClick(e, link.href)
                  }
                  className={`py-2 px-3 rounded font-mono text-sm transition-all ${
                    isActive
                      ? 'text-[#57E8C9] bg-[#57E8C9]/10'
                      : 'text-[#8E9EA9] hover:text-[#57E8C9] hover:bg-[#141E2B]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}