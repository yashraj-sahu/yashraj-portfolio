import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  Mail,
  Phone,
  Cpu,
  Terminal as TerminalIcon,
  Zap,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import Terminal from './Terminal';
import { soundFx } from '../utils/audioSynth';

export default function Hero({ onOpenResume, onOpenCertificate }) {
  const [activeTab, setActiveTab] = useState('card');
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = [
    'Frontend Developer',
    'Backend Developer',
  ];

  // Typewriter effect
  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout;

    if (!isDeleting && displayedRole.length < currentRole.length) {
      timeout = setTimeout(() => {
        setDisplayedRole(
          currentRole.slice(0, displayedRole.length + 1)
        );
      }, 70);
    } else if (
      !isDeleting &&
      displayedRole.length === currentRole.length
    ) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 2000);
    } else if (isDeleting && displayedRole.length > 0) {
      timeout = setTimeout(() => {
        setDisplayedRole(
          currentRole.slice(0, displayedRole.length - 1)
        );
      }, 35);
    } else if (isDeleting && displayedRole.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayedRole, isDeleting, roleIndex]);

  // 3D Card Tilt physics
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();

    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const rotateX = (-y / (rect.height / 2)) * 10;
    const rotateY = (x / (rect.width / 2)) * 10;

    cardRef.current.style.transform =
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;

    cardRef.current.style.transform =
      'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center pt-28 pb-16 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto"
      data-section="Home"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

        {/* Left Column */}
        <div className="lg:col-span-7 space-y-6">

          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0E1724]/90 border border-[#1E2E42] text-xs font-mono text-[#57E8C9] shadow-[0_0_15px_rgba(87,232,201,0.15)]">
            <span className="w-2 h-2 rounded-full bg-[#57E8C9] animate-ping" />

            <span className="text-[#8E9EA9]">
              System.boot()
            </span>

            <span className="text-[#3A4B5D]">|</span>

            <span className="font-semibold text-[#57E8C9]">
              CSE @ Lovely Professional University
            </span>
          </div>

          {/* Main Heading */}
          <div className="space-y-2">
            <h1 className="font-heading text-4xl sm:text-6xl xl:text-7xl font-bold tracking-tight text-[#EDF4F8] leading-[1.08]">
              Yashraj Kumar
              <br />

              <span className="bg-gradient-to-r from-[#E58E4E] via-[#F5C042] to-[#57E8C9] bg-clip-text text-transparent drop-shadow-sm">
                Sahu
              </span>
            </h1>

            {/* Typewriter Role */}
            <div className="h-8 flex items-center">
              <span className="font-mono text-base sm:text-xl font-semibold text-[#57E8C9] flex items-center">
                <span className="text-[#E58E4E] mr-2">
                  &gt;
                </span>

                {displayedRole}

                <span className="inline-block w-2 h-5 bg-[#57E8C9] ml-1 animate-pulse" />
              </span>
            </div>
          </div>

          {/* Professional Bio */}
          <p className="text-base sm:text-lg text-[#8E9EA9] max-w-2xl leading-relaxed">
            I’m a Computer Science & Engineering student focused on building
            <strong className="text-[#EDF4F8] font-semibold">
              {' '}clean, practical software
            </strong>{' '}
            through hands-on projects. I enjoy developing responsive web
            experiences while strengthening my foundations in
            <strong className="text-[#E58E4E]">
              {' '}programming, problem solving, and databases.
            </strong>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">

            <a
              href="#projects"
              onClick={() => soundFx.playClick()}
              onMouseEnter={() => soundFx.playHover()}
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-[#E58E4E] to-[#F5C042] text-[#070A0E] font-mono text-sm font-bold flex items-center gap-2 shadow-[0_0_20px_rgba(229,142,78,0.3)] hover:shadow-[0_0_28px_rgba(229,142,78,0.5)] hover:scale-[1.02] transition-all cursor-pointer"
              data-cursor="PROJECTS"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#skills"
              onClick={() => soundFx.playClick()}
              onMouseEnter={() => soundFx.playHover()}
              className="px-5 py-3 rounded-lg bg-[#0E1724] border border-[#57E8C9]/40 text-[#57E8C9] font-mono text-sm font-semibold flex items-center gap-2 hover:bg-[#57E8C9]/10 hover:border-[#57E8C9] hover:scale-[1.02] transition-all cursor-pointer shadow-[0_0_15px_rgba(87,232,201,0.15)]"
              data-cursor="SKILLS"
            >
              <Zap className="w-4 h-4 text-[#57E8C9]" />
              <span>View Skills</span>
            </a>

            <a
              href="#contact"
              onClick={() => soundFx.playClick()}
              onMouseEnter={() => soundFx.playHover()}
              className="px-5 py-3 rounded-lg bg-[#0E1520] border border-[#1E2D3E] text-[#EDF4F8] font-mono text-sm hover:border-[#8E9EA9] hover:bg-[#141E2B] transition-all cursor-pointer"
              data-cursor="CONTACT"
            >
              <span>Get In Touch</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="pt-2 flex flex-wrap items-center gap-3">

            {/* GitHub */}
            <a
              href="https://github.com/Yashraj-sahu"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => soundFx.playHover()}
              className="p-2.5 rounded-full bg-[#0E1520] border border-[#1E2D3E] text-[#8E9EA9] hover:text-[#57E8C9] hover:border-[#57E8C9]/40 hover:scale-110 transition-all shadow-md"
              title="GitHub Profile"
              data-cursor="GITHUB"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/yashraj-kumar-sahu/"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => soundFx.playHover()}
              className="p-2.5 rounded-full bg-[#0E1520] border border-[#1E2D3E] text-[#8E9EA9] hover:text-[#57E8C9] hover:border-[#57E8C9]/40 hover:scale-110 transition-all shadow-md"
              title="LinkedIn Profile"
              data-cursor="LINKEDIN"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>

            {/* Email */}
            <a
              href="mailto:yashrajkumarsahu@gmail.com"
              onMouseEnter={() => soundFx.playHover()}
              className="p-2.5 rounded-full bg-[#0E1520] border border-[#1E2D3E] text-[#8E9EA9] hover:text-[#E58E4E] hover:border-[#E58E4E]/40 hover:scale-110 transition-all shadow-md"
              title="Send Email"
              data-cursor="EMAIL"
            >
              <Mail className="w-4 h-4" />
            </a>

            {/* Phone */}
            <a
              href="tel:+918349229906"
              onMouseEnter={() => soundFx.playHover()}
              className="p-2.5 rounded-full bg-[#0E1520] border border-[#1E2D3E] text-[#8E9EA9] hover:text-[#57E8C9] hover:border-[#57E8C9]/40 hover:scale-110 transition-all shadow-md"
              title="Call +91-8349229906"
              data-cursor="CALL"
            >
              <Phone className="w-4 h-4" />
            </a>

            <span className="text-xs font-mono text-[#505F6C] pl-2 hidden sm:inline-block">
              // +91 83492 29906
            </span>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-5 flex flex-col items-center">

          {/* Profile / Terminal Toggle */}
          <div className="w-full flex items-center justify-end mb-3 gap-1">

            <button
              onClick={() => {
                soundFx.playClick();
                setActiveTab('card');
              }}
              className={`px-3 py-1.5 rounded-md font-mono text-xs transition-all flex items-center gap-1.5 ${activeTab === 'card'
                  ? 'bg-[#57E8C9]/15 text-[#57E8C9] border border-[#57E8C9]/40 font-semibold'
                  : 'bg-[#0E1520] text-[#6B7D90] border border-[#1E2E42] hover:text-[#EDF4F8]'
                }`}
              data-cursor="CARD"
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>Profile</span>
            </button>

            <button
              onClick={() => {
                soundFx.playClick();
                setActiveTab('terminal');
              }}
              className={`px-3 py-1.5 rounded-md font-mono text-xs transition-all flex items-center gap-1.5 ${activeTab === 'terminal'
                  ? 'bg-[#57E8C9]/15 text-[#57E8C9] border border-[#57E8C9]/40 font-semibold'
                  : 'bg-[#0E1520] text-[#6B7D90] border border-[#1E2E42] hover:text-[#EDF4F8]'
                }`}
              data-cursor="CLI"
            >
              <TerminalIcon className="w-3.5 h-3.5" />
              <span>Terminal CLI</span>
            </button>
          </div>

          {/* Profile Card */}
          {activeTab === 'card' ? (
            <div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="w-full bg-[#0B1017]/85 backdrop-blur-xl border border-[#1E2E42] hover:border-[#57E8C9]/50 rounded-2xl p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.7)] transition-all duration-200 ease-out relative overflow-hidden group select-none"
            >

              {/* Glowing Accents */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-radial from-[#57E8C9]/15 to-transparent pointer-events-none rounded-full blur-xl" />

              <div className="absolute bottom-0 left-0 w-32 h-32 bg-radial from-[#E58E4E]/15 to-transparent pointer-events-none rounded-full blur-xl" />

              {/* Profile Header */}
              <div className="flex items-center gap-4 pb-6 border-b border-[#1A283A]">

                <div className="relative shrink-0">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-gradient-to-br from-[#57E8C9] via-[#E58E4E] to-[#9D7BFF] p-[2px] shadow-[0_0_20px_rgba(87,232,201,0.3)] group-hover:scale-105 transition-transform">
                    <div className="w-full h-full bg-[#070A0E] rounded-[10px] overflow-hidden">
                      <img
                        src="/profile.png"
                        alt="Yashraj Kumar Sahu"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                  </div>
                </div>

                <div className="min-w-0">
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-[#EDF4F8]">
                    Yashraj Kumar Sahu
                  </h3>

                  <p className="text-xs font-mono text-[#8E9EA9] mt-1">
                    Computer Science & Engineering Student
                  </p>

                  <div className="inline-flex items-center gap-1 mt-2 text-[11px] font-mono text-[#57E8C9] bg-[#57E8C9]/10 px-2 py-0.5 rounded border border-[#57E8C9]/20">
                    Lovely Professional University
                  </div>
                </div>
              </div>

              {/* Profile Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-6">

                <div className="bg-[#0E1622]/90 border border-[#1B293C] p-3 rounded-lg">
                  <span className="text-[10px] font-mono uppercase text-[#6B7D90]">
                    Focus
                  </span>

                  <p className="font-mono text-xs font-semibold text-[#EDF4F8] mt-1.5">
                    Web Development
                  </p>
                </div>

                <div className="bg-[#0E1622]/90 border border-[#1B293C] p-3 rounded-lg">
                  <span className="text-[10px] font-mono uppercase text-[#6B7D90]">
                    Programming
                  </span>

                  <p className="font-mono text-xs font-semibold text-[#57E8C9] mt-1.5">
                    C · Python
                  </p>
                </div>

                <div className="bg-[#0E1622]/90 border border-[#1B293C] p-3 rounded-lg">
                  <span className="text-[10px] font-mono uppercase text-[#6B7D90]">
                    Web & Database
                  </span>

                  <p className="font-mono text-xs font-semibold text-[#EDF4F8] mt-1.5">
                    HTML · CSS · JavaScript · React · SQL
                  </p>
                </div>

                <div className="bg-[#0E1622]/90 border border-[#1B293C] p-3 rounded-lg">
                  <span className="text-[10px] font-mono uppercase text-[#6B7D90]">
                    Tools
                  </span>

                  <p className="font-mono text-xs font-semibold text-[#EDF4F8] mt-1.5">
                    Git · GitHub · VS Code
                  </p>
                </div>

              </div>

              {/* Current Focus */}
              <div className="space-y-2 pt-2 border-t border-[#1A283A]">

                <div className="flex items-center justify-between text-[11px] font-mono text-[#6B7D90]">
                  <span>CURRENT FOCUS:</span>

                  <span className="text-[#57E8C9]">
                    WEB DEVELOPMENT
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {[
                    'Frontend Development',
                    'Backend Development',
                    'Databases',
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#141F2D] border border-[#203146] text-[#8E9EA9] hover:text-[#57E8C9] hover:border-[#57E8C9]/40 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ) : (
            /* Interactive Terminal */
            <Terminal
              onOpenResume={onOpenResume}
              onOpenCertificate={onOpenCertificate}
            />
          )}
        </div>
      </div>
    </section>
  );
}