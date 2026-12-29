import React, { useState, useRef, useEffect, Suspense, lazy, useMemo } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Sparkles, ArrowUpRight, BookOpen, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import {
  SKILL_CLUSTERS,
  DEV_TOOLS_SKILLS,
  getSkillPopupData,
} from '../data/portfolioData';

const SkillsUniverse3D = lazy(() => import('./SkillsUniverse3D'));

export default function Skills({ onOpenPopup }) {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { margin: '100px' });
  const [selectedClusterId, setSelectedClusterId] = useState(SKILL_CLUSTERS[0].id);
  const [webglSupported, setWebglSupported] = useState(true);
  const [pageDirection, setPageDirection] = useState(1);
  const [autoFlip, setAutoFlip] = useState(false);

  const bookPages = useMemo(
    () => [
      ...SKILL_CLUSTERS,
      {
        id: 'dev-tools',
        title: 'Development Tools & CS Fundamentals',
        shortTitle: 'Dev Tools',
        color: '#3B82F6',
        skills: DEV_TOOLS_SKILLS,
      },
    ],
    []
  );

  const currentPageIndex = useMemo(() => {
    const idx = bookPages.findIndex((p) => p.id === selectedClusterId);
    return idx >= 0 ? idx : 0;
  }, [bookPages, selectedClusterId]);

  const activePage = bookPages[currentPageIndex];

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
    if (!autoFlip) return;
    const timer = setInterval(() => {
      setPageDirection(1);
      setSelectedClusterId((prev) => {
        const idx = bookPages.findIndex((p) => p.id === prev);
        const nextIdx = (idx + 1) % bookPages.length;
        return bookPages[nextIdx].id;
      });
    }, 2200);
    return () => clearInterval(timer);
  }, [autoFlip, bookPages]);

  const goToPage = (nextIndex, dir = 1) => {
    const wrapped = (nextIndex + bookPages.length) % bookPages.length;
    setPageDirection(dir);
    setSelectedClusterId(bookPages[wrapped].id);
  };

  const handleBookClick = () => {
    if (!autoFlip) {
      setAutoFlip(true);
    }
    goToPage(currentPageIndex + 1, 1);
  };

  const handleSkillClick = (e, skillName, categoryTitle) => {
    e.stopPropagation();
    onOpenPopup({
      type: 'skill',
      eyebrow: 'Technology Profile',
      data: getSkillPopupData(skillName, categoryTitle),
    });
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative overflow-hidden bg-platinum py-24 lg:py-32 text-deep-navy border-b border-slate-200"
    >
      <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <p className="inline-flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-electric">
            <span className="inline-flex items-center justify-center rounded-md bg-electric/10 px-2 py-0.5 font-space text-sm font-extrabold tracking-normal text-electric">
              02
            </span>
            <span>3D Technology Universe</span>
          </p>
          <h2 className="mt-3 font-space text-section-clamp font-bold tracking-tight text-deep-navy">
            The Technologies Behind My Work.
          </h2>
          <p className="mt-3 text-[15px] sm:text-[17px] text-slate-600 leading-relaxed">
            Select an orbital cluster in 3D space or click any technology node to inspect how it
            powers my AI/ML, full-stack, and cloud engineering projects.
          </p>
        </motion.div>

        {/* Main 3D Universe + Readable Side Panel */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left: Interactive 3D Universe */}
          <div className="lg:col-span-7">
            {webglSupported ? (
              <div className="relative h-[380px] sm:h-[460px] w-full rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-[0_18px_45px_rgba(16,24,39,0.05)]">
                <div className="pointer-events-none absolute left-5 top-5 z-10 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-platinum/90 px-3 py-1 font-mono text-[11px] text-electric">
                  <Sparkles className="h-3 w-3" />
                  <span>Click any 3D orbital node</span>
                </div>
                <Suspense
                  fallback={
                    <div className="flex h-full items-center justify-center font-mono text-xs text-slate-500">
                      Loading 3D Technology Universe...
                    </div>
                  }
                >
                  <SkillsUniverse3D
                    clusters={SKILL_CLUSTERS}
                    selectedId={selectedClusterId}
                    onSelect={setSelectedClusterId}
                    inView={inView}
                  />
                </Suspense>
              </div>
            ) : (
              <div className="rounded-3xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
                Interactive 3D view unavailable; use the cluster selector to explore technologies.
              </div>
            )}

            {/* Quick Cluster Selector Pills */}
            <div className="mt-4 flex flex-wrap gap-2">
              {SKILL_CLUSTERS.map((cluster) => {
                const active = cluster.id === selectedClusterId;
                return (
                  <button
                    key={cluster.id}
                    type="button"
                    onClick={() => setSelectedClusterId(cluster.id)}
                    className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                      active
                        ? 'border-deep-navy bg-deep-navy text-white font-semibold'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-electric hover:text-deep-navy'
                    }`}
                  >
                    {cluster.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: 3D Open Fanned Page-Turning Skills Book */}
          <div className="lg:col-span-5">
            <div
              onClick={handleBookClick}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleBookClick();
                }
              }}
              aria-label="Interactive 3D Skills Book — click to flip pages"
              className="group relative cursor-pointer select-none py-4"
              style={{ perspective: '1600px' }}
            >
              {/* 3D Open Book Stage */}
              <div
                className="relative mx-auto flex w-full max-w-[500px] items-stretch"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Left Open Page Wing (angled inward like the reference open book) */}
                <div
                  className="hidden sm:flex w-28 shrink-0 flex-col justify-between rounded-l-2xl border border-r-0 border-slate-200 bg-gradient-to-r from-slate-100 via-platinum to-white p-4 shadow-[-10px_18px_36px_rgba(15,23,42,0.08)]"
                  style={{
                    transformOrigin: 'right center',
                    transform: 'rotateY(18deg)',
                  }}
                >
                  <div>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-electric">
                      Index
                    </span>
                    <div className="mt-3 space-y-1.5">
                      {bookPages.map((p, idx) => (
                        <div
                          key={p.id}
                          className={`truncate font-mono text-[10px] transition-colors ${
                            idx === currentPageIndex
                              ? 'font-bold text-electric'
                              : 'text-slate-400'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')} {p.shortTitle}
                        </div>
                      ))}
                    </div>
                  </div>
                  <span className="font-mono text-[10px] text-slate-400">
                    {String(currentPageIndex + 1).padStart(2, '0')} / {String(bookPages.length).padStart(2, '0')}
                  </span>
                </div>

                {/* Right Spread + Fanned Pages Stack */}
                <div
                  className="relative flex-1"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Fanned Back Pages (angled away to the right, strictly behind active page) */}
                  {[3, 2, 1].map((offset) => {
                    const fanPage = bookPages[(currentPageIndex + offset) % bookPages.length];
                    return (
                      <div
                        key={`${fanPage.id}-fan-${offset}`}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-1 left-0 right-0 rounded-r-2xl border border-slate-300/80 shadow-md transition-transform duration-500"
                        style={{
                          zIndex: 10 - offset,
                          transformOrigin: 'left center',
                          transform: `translateZ(${-offset * 28}px) translateX(${offset * 12}px) rotateY(${offset * 7}deg)`,
                          backgroundColor:
                            offset === 1 ? '#F8FAFC' : offset === 2 ? '#F1F5F9' : '#E2E8F0',
                        }}
                      >
                        <div
                          className="absolute right-2.5 top-5 h-10 w-1 rounded-full opacity-75"
                          style={{ backgroundColor: fanPage.color }}
                        />
                      </div>
                    );
                  })}

                  {/* Active Front Page (always on top, 100% readable) */}
                  <div
                    className="relative z-30 overflow-hidden rounded-r-2xl rounded-l-md sm:rounded-l-none border border-slate-200 bg-white shadow-[0_22px_50px_rgba(15,23,42,0.12)]"
                    style={{
                      transformOrigin: 'left center',
                      transformStyle: 'preserve-3d',
                    }}
                  >
                    {/* Center Book Spine Shadow */}
                    <div
                      className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-deep-navy/15 via-slate-200/40 to-transparent"
                      aria-hidden="true"
                    />

                    {/* Top Bookmark & Page Indicator */}
                    <div className="flex items-center justify-between border-b border-slate-200 bg-platinum/80 pl-7 pr-5 py-3.5">
                      <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-electric">
                        <BookOpen className="h-4 w-4" />
                        <span>Skills Book</span>
                      </div>
                      <span className="font-mono text-xs font-bold text-deep-navy">
                        {String(currentPageIndex + 1).padStart(2, '0')} / {String(bookPages.length).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Animated Turning Page Content */}
                    <div className="relative min-h-[300px] pl-7 pr-5 py-6 sm:pl-8 sm:pr-6">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                          key={activePage.id}
                          initial={{
                            opacity: 0,
                            rotateY: pageDirection > 0 ? 55 : -55,
                          }}
                          animate={{ opacity: 1, rotateY: 0 }}
                          exit={{
                            opacity: 0,
                            rotateY: pageDirection > 0 ? -55 : 55,
                          }}
                          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                          style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
                        >
                          <div className="flex items-center gap-2.5">
                            <span
                              className="h-2.5 w-2.5 rounded-full shrink-0"
                              style={{ backgroundColor: activePage.color }}
                            />
                            <span className="font-mono text-[11px] uppercase tracking-widest text-slate-500">
                              Domain Skills
                            </span>
                          </div>

                          <h3 className="mt-2 font-space text-xl sm:text-2xl font-bold text-deep-navy">
                            {activePage.title}
                          </h3>
                          <p className="mt-1.5 text-xs font-mono text-slate-500">
                            Click book to auto-turn pages · Click skill for details
                          </p>

                          <div className="mt-5 flex flex-wrap gap-2">
                            {activePage.skills.map((skill) => (
                              <motion.button
                                key={skill}
                                type="button"
                                whileHover={{ scale: 1.05, y: -1 }}
                                whileTap={{ scale: 0.96 }}
                                onClick={(e) => handleSkillClick(e, skill, activePage.title)}
                                className="group/chip inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-platinum px-3 py-1.5 font-mono text-xs font-medium text-deep-navy transition-colors hover:border-electric hover:bg-white hover:text-electric"
                              >
                                <span>{skill}</span>
                                <ArrowUpRight className="h-3 w-3 opacity-50 group-hover/chip:opacity-100" />
                              </motion.button>
                            ))}
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* Book Controls Footer */}
                    <div
                      className="flex items-center justify-between border-t border-slate-200 bg-platinum/70 pl-7 pr-5 py-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setAutoFlip(false);
                            goToPage(currentPageIndex - 1, -1);
                          }}
                          aria-label="Previous skill page"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-deep-navy transition-colors hover:border-electric hover:text-electric"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setAutoFlip(false);
                            goToPage(currentPageIndex + 1, 1);
                          }}
                          aria-label="Next skill page"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-deep-navy transition-colors hover:border-electric hover:text-electric"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => setAutoFlip((v) => !v)}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                          autoFlip
                            ? 'border-electric bg-electric text-white'
                            : 'border-slate-200 bg-white text-deep-navy hover:border-electric hover:text-electric'
                        }`}
                      >
                        {autoFlip ? (
                          <>
                            <Pause className="h-3 w-3" />
                            <span>Auto Flipping</span>
                          </>
                        ) : (
                          <>
                            <Play className="h-3 w-3" />
                            <span>Auto Flip</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
