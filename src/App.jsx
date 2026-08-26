import React, { useState, useEffect } from 'react';
import ThreeBackground from './components/ThreeBackground';
import CustomCursor from './components/CustomCursor';
import CircuitRail from './components/CircuitRail';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import IoTSimulator from './components/IoTSimulator';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import EducationTimeline from './components/EducationTimeline';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [bgMode, setBgMode] = useState('constellation');
  const [activeSection, setActiveSection] = useState('home');
  const [resumeOpen, setResumeOpen] = useState(false);
  const sections = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'certificates', label: 'Certificates' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      // 1. If at the very top of the page, highlight Home
      if (scrollY < 100) {
        setActiveSection('home');
        return;
      }

      // 2. If scrolled near the bottom of the page, highlight the last section (Contact)
      if (windowHeight + scrollY >= documentHeight - 60) {
        setActiveSection('contact');
        return;
      }

      // 3. Find the section that occupies the primary focus reading line or has largest visibility
      const navOffset = 90;
      const readingLine = navOffset + windowHeight * 0.28;

      let currentSection = 'home';
      let maxScore = -1;

      for (const sectionData of sections) {
        const section = document.getElementById(sectionData.id);
        if (!section) continue;

        const rect = section.getBoundingClientRect();

        // Check if the section encompasses or is closest to the focal reading line
        if (rect.top <= readingLine && rect.bottom >= navOffset) {
          const visibleTop = Math.max(rect.top, navOffset);
          const visibleBottom = Math.min(rect.bottom, windowHeight);
          const visibleHeight = Math.max(0, visibleBottom - visibleTop);

          // Weight score prioritizing sections active at the reading line
          const score = visibleHeight + (rect.top <= readingLine ? 200 : 0);

          if (score > maxScore) {
            maxScore = score;
            currentSection = sectionData.id;
          }
        }
      }

      // Fallback: If no section crossed the reading line, pick the closest one below navbar
      if (maxScore <= 0) {
        let minDistance = Infinity;
        for (const sectionData of sections) {
          const section = document.getElementById(sectionData.id);
          if (!section) continue;
          const rect = section.getBoundingClientRect();
          const dist = Math.abs(rect.top - navOffset);
          if (dist < minDistance) {
            minDistance = dist;
            currentSection = sectionData.id;
          }
        }
      }

      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);
  return (
    <div className="relative min-h-screen bg-[#070A0E] text-[#EDF4F8] selection:bg-[#57E8C9]/25 selection:text-[#57E8C9]">

      {/* 3D WebGL Three.js Canvas Background */}
      <ThreeBackground mode={bgMode} />

      {/* Cybernetic Ambient Grid Overlay */}
      <div className="fixed inset-0 pointer-events-none z-0 cyber-grid opacity-60" />
      <div className="fixed inset-0 pointer-events-none z-0 cyber-dots opacity-40" />

      {/* Custom Spring-Damper Cursor */}
      <CustomCursor />

      {/* Left Side Circuit Trace Rail */}
      <CircuitRail
        sections={sections}
        activeSection={activeSection}
      />

      {/* Main App Container */}
      <div className="relative z-10 xl:pl-[58px]">

        {/* Navigation Bar */}
        <Navbar
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          bgMode={bgMode}
          setBgMode={setBgMode}
          onOpenResume={() => setResumeOpen(true)}
        />

        {/* Hero Section */}
        <Hero
          onOpenResume={() => setResumeOpen(true)}
        />

        {/* About Section */}
        <About />

        {/* Skills Section */}
        <Skills />

        {/* Projects Section */}
        <Projects />

        {/* IoT Simulator Section */}
        <IoTSimulator />

        {/* Education Section */}
        <EducationTimeline />

        {/* Certificates Section */}
        <Certificates />

        {/* Contact Section */}
        <Contact />

        {/* Footer */}
        <Footer />
      </div>

      {/* Resume / Curriculum Vitae Modal */}
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}