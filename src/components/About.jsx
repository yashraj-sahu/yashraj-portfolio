import React from 'react';
import {
  Code2,
  Database,
  Globe,
  Wrench,
  CheckCircle2,
  User,
} from 'lucide-react';
import { soundFx } from '../utils/audioSynth';

export default function About() {
  const pillars = [
    {
      icon: Globe,
      color: '#57E8C9',
      title: 'Web Development',
      desc: 'Building responsive and interactive web interfaces with HTML, CSS, JavaScript and React, with a focus on clean structure and usability.',
    },
    {
      icon: Code2,
      color: '#E58E4E',
      title: 'Programming',
      desc: 'Strengthening programming fundamentals with C and Python through hands-on practice, logical thinking and problem solving.',
    },
    {
      icon: Database,
      color: '#9D7BFF',
      title: 'Databases',
      desc: 'Working with SQL for querying, filtering, joins, and structured data management.',
    },
    {
      icon: Wrench,
      color: '#F5C042',
      title: 'Development Tools',
      desc: 'Using Git, GitHub and VS Code to manage projects, track development work and maintain an organized coding workflow.',
    },
  ];

  const profileSpecs = [
    { label: 'Focus', value: 'Web Development' },
    { label: 'Programming', value: 'C · Python' },
    { label: 'Frontend', value: 'HTML · CSS · JavaScript · React' },
    { label: 'Database', value: 'SQL' },
    { label: 'Tools', value: 'Git · GitHub · VS Code' },
    { label: 'Status', value: 'Open to Internship Opportunities' },
  ];

  return (
    <section
      id="about"
      className="py-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto scroll-mt-20"
      data-section="About"
    >
      {/* Section Header */}
      <div className="space-y-3 mb-16">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-[#E58E4E] tracking-wider uppercase">
          <span className="w-6 h-[1px] bg-[#E58E4E]" />
          <span>// 01. About Me</span>
        </div>

        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#EDF4F8]">
          Turning ideas into practical software
        </h2>

        <p className="text-base sm:text-lg text-[#8E9EA9] max-w-3xl">
          A Computer Science &amp; Engineering student focused on learning
          through practical projects, strengthening programming fundamentals,
          and building modern web experiences.
        </p>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

        {/* Left: Story */}
        <div className="lg:col-span-7 space-y-6 text-[#8E9EA9] text-base leading-relaxed">

          <div className="bg-[#0B1017]/80 backdrop-blur-md border border-[#1A283A] p-6 sm:p-8 rounded-2xl space-y-5">

            <p>
              I’m a{' '}
              <strong className="text-[#EDF4F8]">
                Computer Science &amp; Engineering student
              </strong>{' '}
              at{' '}
              <strong className="text-[#57E8C9]">
                Lovely Professional University
              </strong>
              , focused on building practical software and developing a
              strong foundation in programming and web development.
            </p>

            <p>
              I enjoy creating responsive web interfaces, working with
              databases, and turning ideas into functional projects. Along
              the way, I’m continuously improving my{' '}
              <strong className="text-[#E58E4E]">
                problem-solving skills
              </strong>{' '}
              and learning how different technologies work together.
            </p>

<p>
  I’m building my development skills through hands-on practice and personal
  projects, with a focus on creating clean, practical software. I enjoy
  understanding problems, learning the technologies needed to solve them, and
  turning ideas into{' '}
  <strong className="text-[#EDF4F8]">
    useful, well-structured applications
  </strong>{' '}
  while continuously improving my programming and problem-solving skills.
</p>
          </div>

          {/* Focus Areas */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {pillars.map((p, idx) => {
              const Icon = p.icon;

              return (
                <div
                  key={idx}
                  onMouseEnter={() => soundFx.playHover()}
                  className="bg-[#0D141F]/90 border border-[#1B293C] hover:border-[#57E8C9]/40 p-5 rounded-xl transition-all duration-300 hover:-translate-y-1 group"
                  data-cursor="PILLAR"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center mb-3 transition-transform group-hover:scale-110"
                    style={{
                      backgroundColor: `${p.color}15`,
                      border: `1px solid ${p.color}40`,
                    }}
                  >
                    <Icon
                      className="w-5 h-5"
                      style={{ color: p.color }}
                    />
                  </div>

                  <h3 className="font-heading font-semibold text-[#EDF4F8] text-base mb-1.5">
                    {p.title}
                  </h3>

                  <p className="text-xs text-[#8E9EA9] leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Developer Profile */}
        <div className="lg:col-span-5">
          <div className="bg-[#0B1017]/90 border border-[#1E2E42] rounded-2xl p-6 sm:p-7 shadow-2xl space-y-6">

            {/* Card Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#1A283A]">
              <div className="flex items-center gap-2.5">
                <User className="w-4 h-4 text-[#57E8C9]" />

                <span className="font-mono text-xs uppercase tracking-widest text-[#EDF4F8] font-bold">
                  Developer Profile
                </span>
              </div>

              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#57E8C9]/10 text-[#57E8C9] border border-[#57E8C9]/30">
                ACTIVE
              </span>
            </div>

            {/* Profile Details */}
            <div className="divide-y divide-[#172332] font-mono text-xs">
              {profileSpecs.map((item, idx) => (
                <div
                  key={idx}
                  className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1"
                >
                  <span className="text-[#6B7D90] font-medium">
                    {item.label}
                  </span>

                  <span className="text-[#EDF4F8] font-semibold sm:text-right">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Current Focus */}
<div className="bg-gradient-to-r from-[#57E8C9]/10 via-[#E58E4E]/10 to-transparent p-4 rounded-xl border border-[#203146] space-y-2">
  <div className="flex items-center gap-2">
    <CheckCircle2 className="w-4 h-4 text-[#57E8C9]" />
    <span className="font-mono text-xs font-bold text-[#EDF4F8]">
      What I’m Looking For
    </span>
  </div>

  <p className="text-xs text-[#8E9EA9] leading-relaxed">
    Seeking software development internships where I can contribute to
    real projects, learn from experienced developers, and continue
    strengthening my engineering skills.
  </p>
</div>

          </div>
        </div>
      </div>
    </section>
  );
}