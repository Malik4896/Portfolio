import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle2, Layers, Cpu } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';

export default function ProjectDetailModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-midnight/70 backdrop-blur-xs p-4 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-border bg-ivory shadow-2xl"
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-border bg-ivory/95 backdrop-blur-md px-6 py-5 sm:px-8">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {project.domains?.map((d) => (
                    <span
                      key={d}
                      className="rounded-md bg-royal/10 px-2.5 py-1 font-mono text-[11px] font-medium text-royal"
                    >
                      {d}
                    </span>
                  ))}
                  {project.status && (
                    <span className="rounded-md border border-border bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate">
                      {project.status}
                    </span>
                  )}
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2.5 font-display text-2xl sm:text-3xl font-extrabold text-navy"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-white text-slate transition-colors hover:border-navy hover:text-navy"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-7 px-6 py-6 sm:px-8 sm:py-8">
              {/* Overview */}
              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-royal">
                  Project Overview
                </h4>
                <p className="mt-2 text-[15px] leading-relaxed text-slate">
                  {project.overview || project.description}
                </p>
              </div>

              {/* Problem & Solution */}
              {(project.problemStatement || project.proposedSolution) && (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {project.problemStatement && (
                    <div className="rounded-xl border border-border bg-white p-5">
                      <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-navy">
                        Problem Statement
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate">
                        {project.problemStatement}
                      </p>
                    </div>
                  )}
                  {project.proposedSolution && (
                    <div className="rounded-xl border border-border bg-white p-5">
                      <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-royal">
                        Proposed Solution
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate">
                        {project.proposedSolution}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Key Features */}
              {project.features && project.features.length > 0 && (
                <div>
                  <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-navy">
                    <Layers className="h-3.5 w-3.5 text-royal" />
                    <span>Key Features</span>
                  </h4>
                  <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {project.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-navy"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Implementation Details */}
              {project.implementationDetails && (
                <div>
                  <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-navy">
                    <Cpu className="h-3.5 w-3.5 text-royal" />
                    <span>Implementation Details</span>
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    {project.implementationDetails}
                  </p>
                </div>
              )}

              {/* Technologies Used */}
              {project.techStack && project.techStack.length > 0 && (
                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-navy">
                    Technologies Used
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-white px-3 py-1.5 font-mono text-xs font-medium text-navy"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Footer Actions */}
              <div className="flex flex-wrap items-center gap-3 border-t border-border pt-5">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-royal"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub Repository</span>
                  </a>
                )}
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-royal bg-royal/5 px-5 py-2.5 text-sm font-semibold text-royal transition-colors hover:bg-royal hover:text-white"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="ml-auto rounded-lg border border-border bg-white px-4 py-2.5 text-sm font-medium text-slate transition-colors hover:border-navy hover:text-navy"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
