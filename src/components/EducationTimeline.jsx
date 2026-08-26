import React from 'react';
import {
  GraduationCap,
  Award,
  BookOpen,
  CheckCircle2,
  Calendar,
  MapPin,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { soundFx } from '../utils/audioSynth';

export default function EducationTimeline() {
  const education = [
    {
      degree: 'Bachelor of Technology — Computer Science & Engineering',
      institution: 'Lovely Professional University',
      location: 'Punjab, India',
      period: '2025 – Present',
      grade: 'CGPA: 9.6',
      gradeHighlight: true,
      desc: 'Focused on Systems Programming, Microcontrollers & IoT, Data Structures & Algorithms, and Database Management Systems.',
    },
    {
      degree: 'Senior Secondary (Class XII) — Science & CS',
      institution: 'Milestone Academy',
      location: 'India',
      period: '2024 - 2025',
      grade: '84.0% Aggregate',
      gradeHighlight: false,
      desc: 'Concentration in Mathematics, Physics, Chemistry, and Computer Science fundamentals.',
    },
    {
      degree: 'Secondary School Examination (Class X)',
      institution: 'Milestone Academy',
      location: 'India',
      period: '2023 - 2024',
      grade: '89.0% Aggregate',
      gradeHighlight: false,
      desc: 'Strong foundation in Science, Mathematics, Analytical Logic, and English Communication.',
    },
  ];

  const milestones = [
    {
      num: '01 // ACADEMIC',
      title: 'Top-Tier Academic Record',
      desc: 'Achieved and sustained a 9.6 / 10.0 CGPA throughout the B.Tech Computer Science and Engineering program at LPU.',
      color: '#57E8C9',
    },
    {
      num: '02 // CERTIFICATIONS',
      title: 'Industry Accredited Skillsets',
      desc: 'Certified across premier platforms including GeeksforGeeks (DSA), Infosys Springboard (Python & Logic), and Udemy (Web Design & AWS Cloud).',
      color: '#E58E4E',
    },
    {
      num: '03 // SYSTEMS & HARDWARE',
      title: 'Multi-Disciplinary Builder',
      desc: 'Engineered working real-world systems spanning IoT microcontroller sensors, Firebase cloud streams, and compiled C++ record architectures.',
      color: '#9D7BFF',
    },
  ];

  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto scroll-mt-20" data-section="Education">
      {/* Section Header */}
      <div className="space-y-3 mb-16">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-[#E58E4E] tracking-wider uppercase">
          <span className="w-6 h-[1px] bg-[#E58E4E]" />
          <span>// 05. Academic & Milestones</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#EDF4F8]">
          Education &amp; Key Achievements
        </h2>
        <p className="text-base sm:text-lg text-[#8E9EA9] max-w-3xl">
          Structured academic foundations paired with relentless practical engineering and continuous learning.
        </p>
      </div>

      {/* Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Education Timeline */}
        <div className="lg:col-span-7 space-y-6">
          <h3 className="font-heading text-xl font-bold text-[#EDF4F8] flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-[#57E8C9]" />
            <span>Academic Qualifications</span>
          </h3>

          <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-[#57E8C9] before:via-[#E58E4E] before:to-[#9D7BFF]">
            {education.map((item, idx) => (
              <div
                key={idx}
                onMouseEnter={() => soundFx.playHover()}
                className="relative bg-[#0B1017]/85 backdrop-blur-md border border-[#1A283A] hover:border-[#57E8C9]/40 p-6 rounded-xl transition-all duration-300 hover:-translate-y-0.5 group"
                data-cursor="EDU"
              >
                {/* Timeline Circle Marker */}
                <div className="absolute -left-[30px] sm:-left-[38px] top-6 w-4 h-4 rounded-full bg-[#070A0E] border-2 border-[#57E8C9] group-hover:scale-125 transition-transform flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#57E8C9]" />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-mono text-[#57E8C9] font-bold">
                    {item.period}
                  </span>
                  <span
                    className={`text-xs font-mono px-2.5 py-0.5 rounded-full font-bold ${
                      item.gradeHighlight
                        ? 'bg-[#57E8C9]/15 text-[#57E8C9] border border-[#57E8C9]/40'
                        : 'bg-[#141E2B] text-[#EDF4F8] border border-[#1E2D3E]'
                    }`}
                  >
                    {item.grade}
                  </span>
                </div>

                <h4 className="font-heading text-lg font-bold text-[#EDF4F8] group-hover:text-[#57E8C9] transition-colors">
                  {item.degree}
                </h4>

                <div className="flex items-center gap-3 text-xs font-mono text-[#8E9EA9] my-2">
                  <span>{item.institution}</span>
                  <span className="text-[#3A4B5D]">•</span>
                  <span>{item.location}</span>
                </div>

                <p className="text-xs text-[#8E9EA9] leading-relaxed pt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Achievements & Milestones */}
        <div className="lg:col-span-5 space-y-6">
          <h3 className="font-heading text-xl font-bold text-[#EDF4F8] flex items-center gap-2">
            <Award className="w-5 h-5 text-[#E58E4E]" />
            <span>Milestones &amp; Distinction</span>
          </h3>

          <div className="space-y-4">
            {milestones.map((m, idx) => (
              <div
                key={idx}
                onMouseEnter={() => soundFx.playHover()}
                className="bg-[#0B1017]/85 backdrop-blur-md border border-[#1A283A] hover:border-[#E58E4E]/40 p-6 rounded-xl transition-all duration-300 hover:-translate-y-0.5 group"
                data-cursor="MILESTONE"
              >
                <span
                  className="font-mono text-xs font-bold tracking-widest uppercase block mb-2"
                  style={{ color: m.color }}
                >
                  {m.num}
                </span>
                <h4 className="font-heading text-base font-bold text-[#EDF4F8] group-hover:text-[#E58E4E] transition-colors mb-2">
                  {m.title}
                </h4>
                <p className="text-xs text-[#8E9EA9] leading-relaxed">{m.desc}</p>
              </div>
            ))}

            {/* Quick Resume Download Card */}
            <div className="bg-gradient-to-br from-[#101824] to-[#0A0F17] border border-[#203146] p-5 rounded-xl space-y-3">
              <div className="flex items-center gap-2 text-[#57E8C9] font-mono text-xs font-bold">
                <Sparkles className="w-4 h-4" />
                <span>Ready to inspect full curriculum?</span>
              </div>
              <p className="text-xs text-[#8E9EA9] leading-relaxed">
                Download a clean, structured PDF of my academic history, project details, and technical certifications.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
