import React, { useState, useEffect, useRef, Suspense, lazy } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ArrowDown, ArrowUpRight, FileDown, FileText, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { HERO_METRICS, PERSONAL_INFO } from '../data/portfolioData';

const HeroScene3D = lazy(() => import('./HeroScene3D'));

function AnimatedStatNumber({ metric }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(metric.value);

  useEffect(() => {
    if (!isInView) return;
    const duration = 900;
    const start = performance.now();
    let frame;

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = metric.numericTarget * eased;
      if (metric.decimals > 0) {
        setDisplay(current.toFixed(metric.decimals));
      } else {
        const rounded = Math.round(current);
        setDisplay(metric.padZero ? String(rounded).padStart(2, '0') : String(rounded));
      }
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setDisplay(metric.value);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, metric]);

  return (
    <span ref={ref} className="font-space text-3xl sm:text-4xl font-bold text-deep-navy">
      {display}
    </span>
  );
}

export default function Hero({ onOpenResume, onOpenPopup, onJumpToSection }) {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { margin: '100px' });
  const [titleIndex, setTitleIndex] = useState(0);
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % PERSONAL_INFO.animatedTitles.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseTilt({ x: nx * 8, y: -ny * 6 });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMouseTilt({ x: 0, y: 0 })}
      className="relative min-h-screen overflow-hidden bg-platinum pt-28 pb-16 text-deep-navy flex flex-col justify-between"
    >
      {/* Background 3D Motion Flow Canvas (lazy-loaded & paused when offscreen) */}
      {webglSupported && (
        <div className="pointer-events-none absolute inset-0 z-0 opacity-85">
          <Suspense fallback={null}>
            <HeroScene3D inView={inView} />
          </Suspense>
        </div>
      )}

      <div className="relative z-10 mx-auto w-full max-w-editorial px-5 sm:px-8 lg:px-12 my-auto">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Side — Creative Typography */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="font-mono text-sm sm:text-base font-semibold tracking-[0.12em] text-deep-navy"
            >
              code by malik
            </motion.p>

            <motion.a
              href={PERSONAL_INFO.resumePdfPath}
              download={PERSONAL_INFO.resumeDownloadName}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.04 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="mt-2.5 inline-flex items-center gap-2 rounded-xl bg-electric px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-600"
            >
              <FileDown className="h-4 w-4" />
              <span>Download Resume</span>
            </motion.a>

            {/* Interactive Main Heading */}
            <motion.button
              type="button"
              onClick={() => onOpenPopup({ type: 'identity', eyebrow: 'Personal Identity' })}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="group mt-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-electric rounded-xl"
              title="Click to view Abdul Malik B J profile"
            >
              <h1 className="font-space text-hero-clamp font-bold tracking-tight text-deep-navy">
                <span className="block">ABDUL</span>
                <span className="block text-electric group-hover:text-blue-700 transition-colors">
                  MALIK B J
                </span>
              </h1>
              <span className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-500 group-hover:text-electric transition-colors">
                <span>Click name for identity card</span>
                <ArrowUpRight className="h-3 w-3" />
              </span>
            </motion.button>

            {/* Vertically Animated Professional Titles */}
            <div className="mt-4 h-9 sm:h-10 overflow-hidden relative w-full">
              <AnimatePresence mode="wait">
                <motion.p
                  key={PERSONAL_INFO.animatedTitles[titleIndex]}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-deep-navy"
                >
                  {PERSONAL_INFO.animatedTitles[titleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Supporting Content */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-4 max-w-xl text-[15px] sm:text-[17px] leading-relaxed text-slate-600"
            >
              {PERSONAL_INFO.heroSupportingText}
            </motion.p>

            {/* Primary Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onJumpToSection('projects')}
                className="inline-flex items-center gap-2 rounded-xl bg-deep-navy px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-electric"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="h-4 w-4" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-deep-navy transition-colors hover:border-electric hover:text-electric"
              >
                <FileText className="h-4 w-4" />
                <span>View Resume</span>
              </motion.button>
            </motion.div>

            {/* Secondary Interactions */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="mt-8 flex flex-wrap items-center gap-6 text-sm text-slate-600"
            >
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-deep-navy transition-colors"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-deep-navy transition-colors"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-2 hover:text-deep-navy transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>Email</span>
              </a>
              <button
                type="button"
                onClick={() => onJumpToSection('about')}
                className="hidden sm:inline-flex items-center gap-1.5 font-mono text-xs text-electric hover:underline ml-2"
              >
                <span>Scroll to Explore</span>
                <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
              </button>
            </motion.div>
          </div>

          {/* Right Side — Frameless Full Standing Portrait */}
          <div className="lg:col-span-5 relative flex items-end justify-center">
            {/* Oversized Low-Opacity Background Typography */}
            <span
              className="pointer-events-none absolute select-none font-space text-[64px] sm:text-[90px] lg:text-[110px] font-bold tracking-tighter text-deep-navy/[0.04] leading-none top-1/2 -translate-y-1/2"
              aria-hidden="true"
            >
              INTELLIGENCE
            </span>

            {/* Frameless Standing Body Portrait (blended cleanly into white background) */}
            <motion.div
              animate={{
                rotateY: mouseTilt.x * 0.4,
                rotateX: mouseTilt.y * 0.4,
              }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative z-10 w-full max-w-[260px] sm:max-w-[300px] flex items-end justify-center"
            >
              <img
                src={PERSONAL_INFO.portraitPath}
                alt="Abdul Malik B J — AI/ML Engineer"
                className="w-full h-auto max-h-[320px] lg:max-h-[360px] rounded-2xl object-contain select-none"
              />
            </motion.div>
          </div>
        </div>

        {/* Interactive Dimensional Statistics */}
        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {HERO_METRICS.map((metric, idx) => (
            <motion.button
              key={metric.id}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.28 + idx * 0.06 }}
              whileHover={{ y: -3 }}
              onClick={() =>
                onOpenPopup({
                  type: 'metric',
                  eyebrow: metric.label,
                  data: metric,
                })
              }
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition-all hover:border-electric hover:shadow-[0_14px_30px_rgba(59,130,246,0.1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-electric"
            >
              <div className="flex items-start justify-between gap-2">
                <AnimatedStatNumber metric={metric} />
                <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-electric" />
              </div>
              <span className="mt-2 font-mono text-xs uppercase tracking-wider text-slate-500">
                {metric.label}
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
