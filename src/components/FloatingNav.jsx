import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileDown, Menu, X } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { PERSONAL_INFO } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export default function FloatingNav({ activeSection, onOpenResume, onJumpToSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    onJumpToSection(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.06)]'
            : 'bg-platinum/80 backdrop-blur-md border-b border-slate-200/50'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-editorial items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Left: Modern Brand Identity */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="group flex items-center text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-electric rounded-lg"
          >
            <div>
              <span className="block font-space text-base font-bold tracking-tight text-deep-navy leading-none group-hover:text-electric transition-colors">
                Abdul Malik B J
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-500 mt-1">
                AI/ML Engineer
              </span>
            </div>
          </button>

          {/* Center: Modern Pill Navigation */}
          <nav
            className="hidden xl:flex items-center gap-1 rounded-full border border-slate-200/90 bg-slate-100/70 p-1"
            aria-label="Primary Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-electric ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-slate-600 hover:text-deep-navy'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="modernHeaderActive"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-deep-navy shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: GitHub & Download CV */}
          <div className="hidden xl:flex items-center gap-2.5">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-deep-navy transition-colors hover:border-electric hover:text-electric"
            >
              <GitHubIcon className="h-4 w-4" />
            </motion.a>
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenResume}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-electric px-4 font-mono text-xs font-semibold text-white shadow-sm transition-colors hover:bg-blue-600"
            >
              <FileDown className="h-3.5 w-3.5" />
              <span>Download CV</span>
            </motion.button>
          </div>

          {/* Mobile / Tablet Menu Button */}
          <div className="flex xl:hidden items-center gap-2">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-deep-navy"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation overlay"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-deep-navy"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Bottom Scroll Progress Line */}
        <div className="h-[2px] w-full bg-transparent" aria-hidden="true">
          <div
            className="h-full bg-electric transition-[width] duration-75"
            style={{ width: `${scrollProgress * 100}%` }}
          />
        </div>
      </header>

      {/* Full-Screen Animated Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-midnight/95 backdrop-blur-2xl p-6 sm:p-10"
          >
            <div className="flex items-center justify-between">
              <span className="font-space text-lg font-bold text-white">
                Abdul Malik B J
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation overlay"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="my-auto flex flex-col gap-3" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-baseline gap-4 text-left font-space text-3xl sm:text-4xl font-bold transition-colors ${
                      isActive ? 'text-cyan' : 'text-white/80 hover:text-white'
                    }`}
                  >
                    <span className="font-mono text-xs text-electric">0{idx + 1}</span>
                    <span>{item.label}</span>
                  </motion.button>
                );
              })}
            </nav>

            <div className="flex items-center gap-3 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-electric px-5 py-3 text-sm font-semibold text-white"
              >
                <FileDown className="h-4 w-4" />
                <span>Download CV</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
