import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  CheckCircle2,
  Copy,
  Check,
  Mail,
  Phone,
  MapPin,
  Maximize2,
  Minimize2,
  Award,
  ArrowUpRight,
  Layers,
  Cpu,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function GlobalPopup({ popup, onClose, onOpenResume, onJumpToSection }) {
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);
  const [copiedKey, setCopiedKey] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (!popup) {
      setIsFullscreen(false);
      return;
    }
    previousFocusRef.current = document.activeElement;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    const timer = setTimeout(() => closeBtnRef.current?.focus(), 60);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [popup, onClose]);

  const handleCopy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <AnimatePresence>
      {popup && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-midnight/80 backdrop-blur-md p-0 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="global-popup-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`relative flex flex-col overflow-hidden border border-white/15 bg-deep-navy text-platinum shadow-2xl ${
              isFullscreen
                ? 'h-full w-full rounded-none'
                : 'max-h-[90vh] w-full max-w-3xl rounded-t-2xl sm:rounded-2xl'
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-midnight/70 px-6 py-4">
              <span className="font-mono text-xs uppercase tracking-widest text-cyan">
                {popup.eyebrow || popup.type}
              </span>
              <div className="flex items-center gap-2">
                {popup.type === 'project' && (
                  <button
                    type="button"
                    onClick={() => setIsFullscreen((v) => !v)}
                    aria-label={isFullscreen ? 'Exit full-screen view' : 'Full-screen view'}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-silver transition-colors hover:border-electric hover:text-white"
                  >
                    {isFullscreen ? (
                      <Minimize2 className="h-4 w-4" />
                    ) : (
                      <Maximize2 className="h-4 w-4" />
                    )}
                  </button>
                )}
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close popup"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-silver transition-colors hover:border-electric hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-electric"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
              {popup.type === 'identity' && (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 items-center">
                  <div className="sm:col-span-5 flex justify-center rounded-xl border border-white/10 bg-midnight/80 p-3">
                    <img
                      src={PERSONAL_INFO.portraitPath}
                      alt={PERSONAL_INFO.name}
                      className="max-h-72 w-auto object-contain rounded-lg"
                    />
                  </div>
                  <div className="sm:col-span-7 space-y-3">
                    <h3 id="global-popup-title" className="font-space text-2xl sm:text-3xl font-bold text-white">
                      {PERSONAL_INFO.name}
                    </h3>
                    <p className="font-mono text-sm text-cyan">{PERSONAL_INFO.title}</p>
                    <p className="text-sm text-silver leading-relaxed">
                      Final-year B.Tech Artificial Intelligence &amp; Data Science student at Aalim
                      Muhammed Salegh College of Engineering.
                    </p>
                    <div className="grid grid-cols-2 gap-2.5 pt-2 text-xs font-mono">
                      <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                        <span className="text-silver block">Location</span>
                        <span className="text-white font-semibold mt-0.5 block">Chennai, TN</span>
                      </div>
                      <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                        <span className="text-silver block">CGPA / Grad</span>
                        <span className="text-white font-semibold mt-0.5 block">8.20 · 2027</span>
                      </div>
                    </div>
                    <p className="text-xs font-mono text-emerald-400">
                      ● Open to internships and entry-level opportunities
                    </p>
                    <div className="flex flex-wrap gap-2.5 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenResume();
                        }}
                        className="rounded-lg bg-electric px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
                      >
                        View Resume
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onJumpToSection('contact');
                        }}
                        className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:border-electric"
                      >
                        Contact Me
                      </button>
                      <a
                        href={PERSONAL_INFO.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:border-electric"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {popup.type === 'metric' && (
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="font-space text-4xl font-bold text-cyan">{popup.data.value}</span>
                    <h3 id="global-popup-title" className="font-space text-xl sm:text-2xl font-bold text-white">
                      {popup.data.popupTitle}
                    </h3>
                  </div>
                  <p className="mt-1 text-sm text-silver">{popup.data.popupSubtitle}</p>
                  <ul className="mt-5 space-y-2.5">
                    {popup.data.details.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-2.5 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-platinum"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                  {popup.data.targetSection && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onJumpToSection(popup.data.targetSection);
                      }}
                      className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-electric px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
                    >
                      <span>Explore Section</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              )}

              {popup.type === 'aboutDomain' && (
                <div>
                  <span className="font-mono text-xs text-cyan">{popup.data.shortCode}</span>
                  <h3 id="global-popup-title" className="mt-1 font-space text-2xl sm:text-3xl font-bold text-white">
                    {popup.data.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-silver leading-relaxed">
                    {popup.data.description}
                  </p>
                  <div className="mt-5">
                    <span className="font-mono text-xs uppercase tracking-wider text-silver">
                      Related Technologies
                    </span>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {popup.data.relatedTech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-cyan"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-5 rounded-xl border border-white/10 bg-midnight/60 p-4">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-silver">
                      Related Project / Experience
                    </span>
                    <p className="mt-1 text-sm font-semibold text-white">{popup.data.relatedProject}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onJumpToSection('projects', popup.data.filterDomain);
                    }}
                    className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-electric px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-500"
                  >
                    <span>Explore Related Projects</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              )}

              {popup.type === 'skill' && (
                <div>
                  <h3 id="global-popup-title" className="font-space text-2xl sm:text-3xl font-bold text-white">
                    {popup.data.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-cyan">
                    Category: {popup.data.category}
                  </p>
                  <div className="mt-5">
                    <span className="font-mono text-xs uppercase tracking-wider text-silver">
                      Used For
                    </span>
                    <ul className="mt-2.5 space-y-2">
                      {popup.data.usedFor.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-platinum"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {popup.data.relatedLibraries?.length > 0 && (
                    <div className="mt-5">
                      <span className="font-mono text-xs uppercase tracking-wider text-silver">
                        Related Technologies
                      </span>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {popup.data.relatedLibraries.map((lib) => (
                          <span
                            key={lib}
                            className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-xs text-cyan"
                          >
                            {lib}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="mt-5 rounded-xl border border-white/10 bg-midnight/60 p-4">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-silver">
                      Related Project / Experience
                    </span>
                    <p className="mt-1 text-sm font-medium text-white">{popup.data.relatedProject}</p>
                  </div>
                </div>
              )}

              {popup.type === 'mlModel' && (
                <div>
                  <span className="font-mono text-xs text-cyan">{popup.data.tag}</span>
                  <h3 id="global-popup-title" className="mt-1 font-space text-2xl font-bold text-white">
                    {popup.data.name}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-silver">
                    {popup.data.purpose}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {popup.data.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-cyan"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {popup.type === 'project' && (
                <div className="space-y-6">
                  {popup.data.image && (
                    <div className="overflow-hidden rounded-xl border border-white/10 bg-midnight">
                      <img
                        src={popup.data.image}
                        alt={popup.data.title}
                        className="w-full max-h-72 object-cover object-top"
                      />
                    </div>
                  )}
                  <div>
                    <div className="flex flex-wrap gap-2">
                      {popup.data.domains?.map((d) => (
                        <span
                          key={d}
                          className="rounded-md bg-electric/15 px-2.5 py-1 font-mono text-[11px] text-cyan"
                        >
                          {d}
                        </span>
                      ))}
                      {popup.data.status && (
                        <span className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-silver">
                          {popup.data.status}
                        </span>
                      )}
                    </div>
                    <h3 id="global-popup-title" className="mt-3 font-space text-2xl sm:text-3xl font-bold text-white">
                      {popup.data.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-silver leading-relaxed">
                      {popup.data.overview || popup.data.description}
                    </p>
                  </div>

                  {(popup.data.problemStatement || popup.data.proposedSolution) && (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {popup.data.problemStatement && (
                        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                          <h4 className="font-mono text-xs uppercase tracking-wider text-silver">
                            Problem Statement
                          </h4>
                          <p className="mt-2 text-sm text-platinum leading-relaxed">
                            {popup.data.problemStatement}
                          </p>
                        </div>
                      )}
                      {popup.data.proposedSolution && (
                        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                          <h4 className="font-mono text-xs uppercase tracking-wider text-cyan">
                            Proposed Solution
                          </h4>
                          <p className="mt-2 text-sm text-platinum leading-relaxed">
                            {popup.data.proposedSolution}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {popup.data.features?.length > 0 && (
                    <div>
                      <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-silver">
                        <Layers className="h-3.5 w-3.5 text-electric" />
                        <span>Key Features</span>
                      </h4>
                      <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {popup.data.features.map((f) => (
                          <li
                            key={f}
                            className="flex items-start gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-platinum"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {popup.data.implementationDetails && (
                    <div>
                      <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-silver">
                        <Cpu className="h-3.5 w-3.5 text-cyan" />
                        <span>Implementation Details</span>
                      </h4>
                      <p className="mt-2 text-sm text-silver leading-relaxed">
                        {popup.data.implementationDetails}
                      </p>
                    </div>
                  )}

                  {popup.data.techStack?.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {popup.data.techStack.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-cyan"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-3 border-t border-white/10 pt-4">
                    {popup.data.githubUrl && (
                      <a
                        href={popup.data.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-electric px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-500"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>GitHub Repository</span>
                      </a>
                    )}
                    {popup.data.liveDemoUrl && (
                      <a
                        href={popup.data.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-cyan/40 bg-cyan/10 px-4 py-2.5 text-xs font-semibold text-cyan hover:bg-cyan hover:text-midnight"
                      >
                        <ExternalLink className="h-4 w-4" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              )}

              {popup.type === 'repo' && (
                <div className="space-y-4">
                  <h3 id="global-popup-title" className="font-space text-2xl font-bold text-white">
                    {popup.data.name}
                  </h3>
                  <p className="text-sm sm:text-base text-silver leading-relaxed">
                    {popup.data.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {popup.data.language && (
                      <span className="rounded-md bg-electric/15 px-3 py-1 font-mono text-xs text-cyan">
                        {popup.data.language}
                      </span>
                    )}
                    {popup.data.domains?.map((d) => (
                      <span
                        key={d}
                        className="rounded-md border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-silver"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                  <div className="grid grid-cols-3 gap-3 rounded-xl border border-white/10 bg-midnight/70 p-4 font-mono text-xs">
                    <div>
                      <span className="text-silver block">Stars</span>
                      <span className="text-white font-semibold">{popup.data.stars}</span>
                    </div>
                    <div>
                      <span className="text-silver block">Forks</span>
                      <span className="text-white font-semibold">{popup.data.forks}</span>
                    </div>
                    <div>
                      <span className="text-silver block">Updated</span>
                      <span className="text-white font-semibold">
                        {popup.data.updatedAt ? new Date(popup.data.updatedAt).toLocaleDateString() : 'N/A'}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={popup.data.htmlUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-electric px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-500"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>Open on GitHub</span>
                    </a>
                    {popup.data.homepage && (
                      <a
                        href={popup.data.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-cyan/40 bg-cyan/10 px-4 py-2.5 text-xs font-semibold text-cyan"
                      >
                        <ExternalLink className="h-4 w-4" />
                        <span>Live Deployment</span>
                      </a>
                    )}
                  </div>
                </div>
              )}

              {popup.type === 'education' && (
                <div className="space-y-4">
                  <span className="font-mono text-xs text-cyan">{popup.data.period}</span>
                  <h3 id="global-popup-title" className="font-space text-2xl font-bold text-white">
                    {popup.data.institution}
                  </h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-sm">
                    <div className="rounded-lg border border-white/10 bg-white/5 p-3.5">
                      <span className="font-mono text-[11px] text-silver block">Degree &amp; Specialization</span>
                      <span className="text-white font-semibold mt-1 block">
                        {popup.data.degree} — {popup.data.field}
                      </span>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-white/5 p-3.5">
                      <span className="font-mono text-[11px] text-silver block">Score &amp; Status</span>
                      <span className="text-cyan font-semibold mt-1 block">
                        {popup.data.score} · {popup.data.status}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-silver">Affiliation: {popup.data.affiliation}</p>
                </div>
              )}

              {popup.type === 'experience' && (
                <div className="space-y-4">
                  <span className="font-mono text-xs text-cyan">{popup.data.duration}</span>
                  <h3 id="global-popup-title" className="font-space text-2xl font-bold text-white">
                    {popup.data.company}
                  </h3>
                  <p className="text-base font-semibold text-electric">{popup.data.role}</p>
                  <ul className="space-y-2">
                    {popup.data.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2.5 text-sm text-platinum">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {popup.data.technologies.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-xs text-cyan"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="rounded-xl border border-white/10 bg-midnight/60 p-4 text-xs">
                    <span className="font-mono text-silver block">Relevant Project</span>
                    <span className="text-white font-semibold mt-1 block text-sm">
                      {popup.data.relevantProject}
                    </span>
                  </div>
                </div>
              )}

              {popup.type === 'certification' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-cyan">{popup.data.issuer}</span>
                    {popup.data.level && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-gold/10 px-3 py-1 font-mono text-xs font-semibold text-gold">
                        <Award className="h-3.5 w-3.5" />
                        <span>{popup.data.level}</span>
                      </span>
                    )}
                  </div>
                  <h3 id="global-popup-title" className="font-space text-2xl sm:text-3xl font-bold text-white">
                    {popup.data.title}
                  </h3>
                  {popup.data.score && (
                    <div className="inline-block rounded-xl border border-gold/40 bg-gold/10 px-5 py-3">
                      <span className="font-space text-4xl font-bold text-gold block">
                        {popup.data.score}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-silver">
                        Final Score
                      </span>
                    </div>
                  )}
                  <p className="text-sm text-silver leading-relaxed">{popup.data.description}</p>
                  <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                    <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                      <span className="text-silver block">Domain</span>
                      <span className="text-white font-semibold mt-0.5 block">
                        {popup.data.domain}
                      </span>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                      <span className="text-silver block">Status</span>
                      <span className="text-white font-semibold mt-0.5 block">
                        {popup.data.date || popup.data.status}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {popup.type === 'contactItem' && (
                <div className="space-y-4">
                  <h3 id="global-popup-title" className="font-space text-2xl font-bold text-white">
                    {popup.data.title}
                  </h3>
                  <p className="font-mono text-base text-cyan">{popup.data.value}</p>
                  {popup.data.subtitle && (
                    <p className="text-sm text-silver">{popup.data.subtitle}</p>
                  )}
                  <div className="flex flex-wrap gap-3 pt-2">
                    {popup.data.copyValue && (
                      <button
                        type="button"
                        onClick={() => handleCopy(popup.data.copyValue, 'contact')}
                        className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:border-electric"
                      >
                        {copiedKey === 'contact' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>{popup.data.copyLabel || 'Copy'}</span>
                          </>
                        )}
                      </button>
                    )}
                    {popup.data.href && (
                      <a
                        href={popup.data.href}
                        className="inline-flex items-center gap-2 rounded-lg bg-electric px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
                      >
                        {popup.data.kind === 'email' ? (
                          <Mail className="h-3.5 w-3.5" />
                        ) : popup.data.kind === 'phone' ? (
                          <Phone className="h-3.5 w-3.5" />
                        ) : (
                          <MapPin className="h-3.5 w-3.5" />
                        )}
                        <span>{popup.data.actionLabel}</span>
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
