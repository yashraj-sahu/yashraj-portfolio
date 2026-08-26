import React, { useState } from 'react';
import {
  Code,
  Globe,
  Database,
  Layers,
  Wrench,
  Search,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { soundFx } from '../utils/audioSynth';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', label: 'All Skills', icon: Sparkles },
    { id: 'languages', label: 'Languages', icon: Code },
    { id: 'frontend', label: 'Frontend', icon: Globe },
    { id: 'database', label: 'Database', icon: Database },
    { id: 'cs', label: 'CS Foundations', icon: Layers },
    { id: 'tools', label: 'Tools', icon: Wrench },
  ];

  const skillList = [
    // =========================
    // PROGRAMMING LANGUAGES
    // =========================

    {
      name: 'C++',
      category: 'languages',
      level: 'Strong',
      icon: Code,
      highlight: '#57E8C9',
      desc: 'Object-oriented programming, STL, file handling, memory concepts and problem solving.',
    },

    {
      name: 'C',
      category: 'languages',
      level: 'Proficient',
      icon: Terminal,
      highlight: '#57E8C9',
      desc: 'Programming fundamentals, pointers, structures, functions and memory concepts.',
    },

    {
      name: 'Python',
      category: 'languages',
      level: 'Proficient',
      icon: Code,
      highlight: '#E58E4E',
      desc: 'Programming fundamentals, scripting, problem solving and small automation tasks.',
    },

    // =========================
    // FRONTEND
    // =========================

    {
      name: 'HTML',
      category: 'frontend',
      level: 'Strong',
      icon: Globe,
      highlight: '#E58E4E',
      desc: 'Semantic markup, structured layouts, accessibility basics and modern web page structure.',
    },

    {
      name: 'CSS',
      category: 'frontend',
      level: 'Strong',
      icon: Globe,
      highlight: '#57E8C9',
      desc: 'Responsive layouts using Flexbox, Grid, animations and modern CSS techniques.',
    },

    {
      name: 'JavaScript',
      category: 'frontend',
      level: 'Proficient',
      icon: Globe,
      highlight: '#F5C042',
      desc: 'ES6+, DOM manipulation, events, asynchronous programming and interactive interfaces.',
    },

    {
      name: 'React',
      category: 'frontend',
      level: 'Proficient',
      icon: Globe,
      highlight: '#57E8C9',
      desc: 'Component-based UI development, hooks, state management and reusable interfaces.',
    },

    // =========================
    // DATABASE
    // =========================

    {
      name: 'SQL',
      category: 'database',
      level: 'Proficient',
      icon: Database,
      highlight: '#9D7BFF',
      desc: 'Relational data, queries, filtering, joins, aggregation and database fundamentals.',
    },

    // =========================
    // COMPUTER SCIENCE
    // =========================

    {
      name: 'Data Structures & Algorithms',
      category: 'cs',
      level: 'Proficient',
      icon: Layers,
      highlight: '#57E8C9',
      desc: 'Arrays, linked lists, stacks, queues, trees, sorting, searching and algorithmic problem solving.',
    },

    {
      name: 'Object-Oriented Programming',
      category: 'cs',
      level: 'Strong',
      icon: Layers,
      highlight: '#E58E4E',
      desc: 'Encapsulation, inheritance, polymorphism, abstraction and class-based program design.',
    },

    // =========================
    // DEVELOPMENT TOOLS
    // =========================

    {
      name: 'Git',
      category: 'tools',
      level: 'Proficient',
      icon: Wrench,
      highlight: '#E58E4E',
      desc: 'Version control, commits, branches and maintaining development history.',
    },

    {
      name: 'GitHub',
      category: 'tools',
      level: 'Proficient',
      icon: Wrench,
      highlight: '#57E8C9',
      desc: 'Repository management, source control and project collaboration.',
    },

    {
      name: 'VS Code',
      category: 'tools',
      level: 'Proficient',
      icon: Wrench,
      highlight: '#57E8C9',
      desc: 'Primary development environment for coding, debugging and project development.',
    },
  ];

  const filteredSkills = skillList.filter((skill) => {
    const matchesCategory =
      activeCategory === 'all' ||
      skill.category === activeCategory;

    const query = searchQuery.trim().toLowerCase();

    const matchesSearch =
      query === '' ||
      skill.name.toLowerCase().includes(query) ||
      skill.desc.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  return (
    <section
      id="skills"
      className="py-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto scroll-mt-20"
      data-section="Skills"
    >
      {/* Section Header */}
      <div className="space-y-3 mb-12">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-[#57E8C9] tracking-wider uppercase">
          <span className="w-6 h-[1px] bg-[#57E8C9]" />
          <span>// 02. Skills</span>
        </div>

        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#EDF4F8]">
          Technical Skills
        </h2>

        <p className="text-base sm:text-lg text-[#8E9EA9] max-w-3xl">
          A practical overview of the technologies and computer science
          fundamentals I use to build, debug, and improve software.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10">

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => {
                  soundFx.playClick();
                  setActiveCategory(cat.id);
                }}
                onMouseEnter={() => soundFx.playHover()}
                className={`px-3.5 py-2 rounded-lg font-mono text-xs transition-all whitespace-nowrap flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? 'bg-[#57E8C9]/15 text-[#57E8C9] border border-[#57E8C9]/40 font-semibold shadow-[0_0_12px_rgba(87,232,201,0.15)]'
                    : 'bg-[#0E1520] text-[#8E9EA9] border border-[#1E2D3E] hover:text-[#EDF4F8] hover:bg-[#141E2B]'
                }`}
                data-cursor="FILTER"
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Search */}
        <div className="relative min-w-[240px] md:min-w-[280px]">
          <Search className="w-4 h-4 text-[#6B7D90] absolute left-3.5 top-1/2 -translate-y-1/2" />

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search skills..."
            className="w-full pl-9 pr-10 py-2 bg-[#0E1520] border border-[#1E2D3E] rounded-lg text-xs font-mono text-[#EDF4F8] placeholder-[#505F6C] outline-none focus:border-[#57E8C9]/50 focus:bg-[#111A27] transition-all"
          />

          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-[#6B7D90] hover:text-[#EDF4F8] transition-colors"
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredSkills.map((skill, idx) => {
          const Icon = skill.icon;

          return (
            <div
              key={`${skill.name}-${idx}`}
              onMouseEnter={() => soundFx.playHover()}
              className="min-h-[150px] bg-[#0B1017]/85 backdrop-blur-md border border-[#1A283A] hover:border-[#57E8C9]/40 rounded-xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.5)] flex flex-col group"
              data-cursor="SKILL"
            >
              {/* Top Row */}
              <div className="flex items-center justify-between gap-3 mb-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-9 h-9 rounded-lg flex-shrink-0 flex items-center justify-center transition-transform group-hover:scale-110"
                    style={{
                      backgroundColor: `${skill.highlight}15`,
                      border: `1px solid ${skill.highlight}35`,
                    }}
                  >
                    <Icon
                      className="w-4 h-4"
                      style={{ color: skill.highlight }}
                    />
                  </div>

                  <h3 className="font-heading font-bold text-base text-[#EDF4F8] group-hover:text-[#57E8C9] transition-colors">
                    {skill.name}
                  </h3>
                </div>

                <span
                  className="text-[10px] font-mono px-2 py-0.5 rounded font-semibold flex-shrink-0"
                  style={{
                    backgroundColor: `${skill.highlight}12`,
                    color: skill.highlight,
                    border: `1px solid ${skill.highlight}30`,
                  }}
                >
                  {skill.level}
                </span>
              </div>

              {/* Description */}
              <p className="text-xs text-[#8E9EA9] leading-relaxed">
                {skill.desc}
              </p>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredSkills.length === 0 && (
        <div className="text-center py-12 bg-[#0E1520]/50 border border-[#1A283A] rounded-xl font-mono text-sm text-[#8E9EA9]">
          No skills found matching{' '}
          <span className="text-[#57E8C9]">
            "{searchQuery}"
          </span>
          .
        </div>
      )}

      {/* Closing Statement */}
      <div className="mt-10 text-center">
        <p className="text-sm font-mono text-[#6B7D90]">
          Focused on learning by building, solving problems, and improving through practice.
        </p>
      </div>
    </section>
  );
}