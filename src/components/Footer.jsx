import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Footer({ onOpenResume, onJumpToSection }) {
  return (
    <footer className="bg-midnight border-t border-white/10 text-silver py-16">
      <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
        {/* Animated AM Monogram Closing Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55 }}
          className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="font-space text-xl sm:text-2xl font-bold uppercase tracking-tight text-white">
              {PERSONAL_INFO.name}
            </p>
            <p className="mt-1 text-sm text-silver">
              AI/ML Engineer | Building Intelligent Solutions
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="hover:text-white transition-colors"
            >
              Email
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="hover:text-white transition-colors"
            >
              Resume
            </button>
            <button
              type="button"
              onClick={() => onJumpToSection('home')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs font-semibold text-white transition-colors hover:border-cyan"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>

        <div className="mt-10 border-t border-white/10 pt-6 font-mono text-xs text-silver/70">
          Copyright &copy; 2026 {PERSONAL_INFO.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
