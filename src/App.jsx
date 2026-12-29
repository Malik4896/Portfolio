import React, { useState, useEffect, useRef } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import OpeningLoader from './components/OpeningLoader';
import FloatingNav from './components/FloatingNav';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import GlobalPopup from './components/GlobalPopup';
import ResumeModal from './components/ResumeModal';

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = [
  'home',
  'about',
  'skills',
  'projects',
  'education',
  'experience',
  'certifications',
  'contact',
];

export default function App() {
  const [loaderDone, setLoaderDone] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [popup, setPopup] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedDomain, setSelectedDomain] = useState('All Projects');
  const lenisRef = useRef(null);

  // Initialize Lenis Smooth Scroll + GSAP ScrollTrigger sync
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Active section scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleJumpToSection = (sectionId, domainFilter = null) => {
    if (domainFilter) {
      setSelectedDomain(domainFilter);
    }
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -20 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-midnight text-platinum">
        {!loaderDone && <OpeningLoader onComplete={() => setLoaderDone(true)} />}

        <FloatingNav
          activeSection={activeSection}
          onOpenResume={() => setResumeOpen(true)}
          onJumpToSection={handleJumpToSection}
        />

        <main>
          <Hero
            onOpenResume={() => setResumeOpen(true)}
            onOpenPopup={setPopup}
            onJumpToSection={handleJumpToSection}
          />
          <About onOpenPopup={setPopup} />
          <Skills onOpenPopup={setPopup} />
          <Projects
            onOpenPopup={setPopup}
            selectedDomain={selectedDomain}
            onSelectDomain={setSelectedDomain}
          />
          <Education onOpenPopup={setPopup} />
          <Experience onOpenPopup={setPopup} />
          <Certifications onOpenPopup={setPopup} />
          <Contact onOpenPopup={setPopup} />
        </main>

        <Footer
          onOpenResume={() => setResumeOpen(true)}
          onJumpToSection={handleJumpToSection}
        />

        <GlobalPopup
          popup={popup}
          onClose={() => setPopup(null)}
          onOpenResume={() => setResumeOpen(true)}
          onJumpToSection={handleJumpToSection}
        />
        <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}
