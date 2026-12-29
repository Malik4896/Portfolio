import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Download,
  Printer,
  FileText,
  ExternalLink,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  PERSONAL_INFO,
  EDUCATION_DATA,
  EXPERIENCE_DATA,
  FEATURED_PROJECTS,
  CERTIFICATIONS_DATA,
  LANGUAGES_DATA,
  SKILL_CLUSTERS,
  DEV_TOOLS_SKILLS,
} from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('updated');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (!isOpen) {
      setIsFullscreen(false);
      setZoom(1);
      return;
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const handlePrint = () => {
    setActiveTab('updated');
    setTimeout(() => {
      window.print();
    }, 100);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-midnight/85 backdrop-blur-md p-0 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`flex flex-col overflow-hidden border border-white/15 bg-deep-navy shadow-2xl ${
              isFullscreen
                ? 'h-full w-full rounded-none'
                : 'h-[92vh] w-full max-w-5xl rounded-none sm:rounded-2xl'
            }`}
          >
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-midnight px-4 py-3.5 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-electric text-white">
                  <FileText className="h-4 w-4" />
                </span>
                <div>
                  <h2 id="resume-modal-title" className="font-space text-base sm:text-lg font-bold text-white">
                    Resume — {PERSONAL_INFO.name}
                  </h2>
                  <p className="font-mono text-[11px] text-silver">
                    {PERSONAL_INFO.resumeDownloadName}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-lg border border-white/10 bg-deep-navy p-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab('updated')}
                    className={`rounded-md px-3 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                      activeTab === 'updated'
                        ? 'bg-electric text-white'
                        : 'text-silver hover:text-white'
                    }`}
                  >
                    Updated Printable (04 Certs)
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('pdf')}
                    className={`rounded-md px-3 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                      activeTab === 'pdf'
                        ? 'bg-electric text-white'
                        : 'text-silver hover:text-white'
                    }`}
                  >
                    Original PDF
                  </button>
                </div>

                {activeTab === 'updated' && (
                  <>
                    <div className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-1.5 py-1">
                      <button
                        type="button"
                        onClick={() => setZoom((z) => Math.max(0.8, +(z - 0.1).toFixed(1)))}
                        aria-label="Zoom out"
                        className="p-1 text-silver hover:text-white"
                      >
                        <ZoomOut className="h-3.5 w-3.5" />
                      </button>
                      <span className="font-mono text-[11px] text-white px-1">
                        {Math.round(zoom * 100)}%
                      </span>
                      <button
                        type="button"
                        onClick={() => setZoom((z) => Math.min(1.3, +(z + 0.1).toFixed(1)))}
                        aria-label="Zoom in"
                        className="p-1 text-silver hover:text-white"
                      >
                        <ZoomIn className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handlePrint}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-2 font-mono text-xs font-semibold text-white hover:border-cyan"
                    >
                      <Printer className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Print / Save PDF</span>
                    </button>
                  </>
                )}

                <a
                  href={PERSONAL_INFO.resumePdfPath}
                  download={PERSONAL_INFO.resumeDownloadName}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-electric px-3.5 py-2 font-mono text-xs font-semibold text-white hover:bg-blue-500"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </a>

                <button
                  type="button"
                  onClick={() => setIsFullscreen((v) => !v)}
                  aria-label={isFullscreen ? 'Exit full screen' : 'Full screen'}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-silver hover:text-white"
                >
                  {isFullscreen ? (
                    <Minimize2 className="h-4 w-4" />
                  ) : (
                    <Maximize2 className="h-4 w-4" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume viewer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-silver hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto bg-midnight/60 p-4 sm:p-8">
              {activeTab === 'pdf' ? (
                <div className="flex h-full flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-deep-navy px-4 py-2.5 text-xs text-silver">
                    <span>
                      Original uploaded PDF ({PERSONAL_INFO.resumeDownloadName}). Switch to{' '}
                      <strong className="text-white">Updated Printable</strong> to view all 04
                      certifications including NPTEL Elite (69%).
                    </span>
                    <a
                      href={PERSONAL_INFO.resumePdfPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-cyan hover:underline"
                    >
                      <span>Open in New Tab</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                  <iframe
                    src={PERSONAL_INFO.resumePdfPath}
                    title="Abdul Malik B J Original Resume PDF"
                    className="h-full min-h-[540px] w-full rounded-xl border border-white/10 bg-white"
                  />
                </div>
              ) : (
                <div
                  id="printable-resume-sheet"
                  style={{ transform: `scale(${zoom})`, transformOrigin: 'top center' }}
                  className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xl text-deep-navy transition-transform"
                >
                  <div className="border-b border-slate-200 pb-5 text-center">
                    <h1 className="font-space text-2xl sm:text-3xl font-bold tracking-tight text-deep-navy uppercase">
                      {PERSONAL_INFO.name}
                    </h1>
                    <p className="mt-1 text-sm font-semibold text-electric">{PERSONAL_INFO.title}</p>
                    <p className="mt-2 text-xs text-slate-600">
                      {PERSONAL_INFO.location} | {PERSONAL_INFO.phone} | {PERSONAL_INFO.email} |{' '}
                      <a href={PERSONAL_INFO.linkedinUrl} className="text-electric underline">
                        LinkedIn
                      </a>{' '}
                      |{' '}
                      <a href={PERSONAL_INFO.githubUrl} className="text-electric underline">
                        GitHub
                      </a>
                    </p>
                  </div>

                  <div className="mt-5">
                    <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-deep-navy border-b border-slate-200 pb-1">
                      Professional Summary
                    </h3>
                    <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-slate-600">
                      Final-year B.Tech Artificial Intelligence &amp; Data Science student (CGPA
                      8.20) seeking an AI/ML internship. Strong foundation in Python, Machine
                      Learning, Deep Learning, and Data Structures and Algorithms, with hands-on
                      experience building PrescientIQ, an AI-powered predictive analytics platform
                      integrating four Python ML models. Experienced with SQL and NoSQL databases,
                      MERN stack development, and cloud infrastructure using AWS, Docker, and
                      Terraform.
                    </p>
                  </div>

                  <div className="mt-5">
                    <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-deep-navy border-b border-slate-200 pb-1">
                      Technical Skills
                    </h3>
                    <div className="mt-2 space-y-1 text-xs sm:text-[13px]">
                      {SKILL_CLUSTERS.map((cluster) => (
                        <p key={cluster.id} className="text-slate-600">
                          <strong className="text-deep-navy">{cluster.title}:</strong>{' '}
                          {cluster.skills.join(', ')}
                        </p>
                      ))}
                      <p className="text-slate-600">
                        <strong className="text-deep-navy">Development Tools:</strong>{' '}
                        {DEV_TOOLS_SKILLS.join(', ')}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-deep-navy border-b border-slate-200 pb-1">
                      Projects
                    </h3>
                    <div className="mt-2.5 space-y-3">
                      {FEATURED_PROJECTS.slice(0, 3).map((proj) => (
                        <div key={proj.id}>
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h4 className="text-xs sm:text-sm font-bold text-deep-navy">
                              {proj.title}
                            </h4>
                            <span className="font-mono text-[11px] text-slate-500">
                              {proj.techStack.slice(0, 4).join(', ')}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                            {proj.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5">
                    <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-deep-navy border-b border-slate-200 pb-1">
                      Internship Experience
                    </h3>
                    <div className="mt-2.5 space-y-3">
                      {EXPERIENCE_DATA.map((exp) => (
                        <div key={exp.id}>
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h4 className="text-xs sm:text-sm font-bold text-deep-navy">
                              {exp.role} – {exp.company}
                            </h4>
                            <span className="font-mono text-[11px] text-slate-500">
                              {exp.duration}
                            </span>
                          </div>
                          <ul className="mt-1 list-disc pl-4 text-xs text-slate-600 space-y-0.5">
                            {exp.responsibilities.slice(0, 3).map((r) => (
                              <li key={r}>{r}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5">
                    <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-deep-navy border-b border-slate-200 pb-1">
                      Education
                    </h3>
                    <div className="mt-2 space-y-2">
                      {EDUCATION_DATA.map((edu) => (
                        <div
                          key={edu.id}
                          className="flex flex-wrap items-baseline justify-between gap-2 text-xs"
                        >
                          <div>
                            <strong className="text-deep-navy">
                              {edu.degree} – {edu.field}
                            </strong>{' '}
                            <span className="text-slate-600">| {edu.score}</span>
                            <div className="text-slate-500">
                              {edu.institution} ({edu.affiliation})
                            </div>
                          </div>
                          <span className="font-mono text-[11px] text-slate-500">{edu.period}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5">
                    <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-deep-navy border-b border-slate-200 pb-1">
                      Certifications (04)
                    </h3>
                    <ul className="mt-2 list-disc pl-4 text-xs text-slate-600 space-y-1">
                      {CERTIFICATIONS_DATA.map((cert) => (
                        <li key={cert.id}>
                          <strong className="text-deep-navy">{cert.issuer}</strong> – {cert.title}{' '}
                          {cert.level && cert.score
                            ? `(${cert.level}, ${cert.score})`
                            : cert.date
                            ? `(${cert.date})`
                            : ''}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5">
                    <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-deep-navy border-b border-slate-200 pb-1">
                      Languages
                    </h3>
                    <p className="mt-2 text-xs text-slate-600">{LANGUAGES_DATA.join(' | ')}</p>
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
