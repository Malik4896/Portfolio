import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import {
  FEATURED_PROJECTS,
  PROJECT_DOMAINS,
} from '../data/portfolioData';
import { fetchGitHubPortfolioData } from '../services/githubService';

export default function Projects({
  onOpenPopup,
  selectedDomain,
  onSelectDomain,
}) {
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    let mounted = true;
    fetchGitHubPortfolioData()
      .then(({ repos: fetched }) => {
        if (!mounted) return;
        setRepos(fetched);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const enrichedFeatured = useMemo(() => {
    return FEATURED_PROJECTS.map((proj) => {
      if (!proj.repoName) return proj;
      const match = repos.find(
        (r) => r.name.toLowerCase() === proj.repoName.toLowerCase()
      );
      if (!match) return proj;
      return {
        ...proj,
        stars: match.stars,
        forks: match.forks,
        updatedAt: match.updatedAt,
        liveDemoUrl: proj.liveDemoUrl || match.homepage || null,
      };
    });
  }, [repos]);

  const filteredDomainProjects = useMemo(() => {
    if (selectedDomain === 'All Projects') return enrichedFeatured;
    return enrichedFeatured.filter((p) => p.domains.includes(selectedDomain));
  }, [selectedDomain, enrichedFeatured]);

  const openProjectPopup = (project) => {
    onOpenPopup({
      type: 'project',
      eyebrow: `Project ${project.number}`,
      data: project,
    });
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-white py-24 lg:py-32 text-deep-navy"
    >
      <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <p className="inline-flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-electric">
            <span className="inline-flex items-center justify-center rounded-md bg-electric/10 px-2 py-0.5 font-space text-sm font-extrabold tracking-normal text-electric">
              03
            </span>
            <span>Engineering Exhibition</span>
          </p>
          <h2 className="mt-3 font-space text-section-clamp font-bold tracking-tight text-deep-navy">
            Ideas Engineered Into Reality.
          </h2>
        </motion.div>

        {/* DOMAIN-BASED PROJECT EXPLORER */}
        <div className="mt-12">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-electric">
                Domain-Based Explorer
              </p>
              <h3 className="mt-2 font-space text-2xl sm:text-3xl font-bold text-deep-navy">
                Filter Projects by Engineering Domain
              </h3>
            </div>
            <span className="font-mono text-xs font-semibold text-electric shrink-0">
              Showing {filteredDomainProjects.length} Projects
            </span>
          </div>

          {/* Animated Segmented Domain Navigation */}
          <div className="mt-6 -mx-5 px-5 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar">
            <div className="inline-flex items-center gap-1.5 rounded-2xl border border-slate-200 bg-platinum p-1.5">
              {PROJECT_DOMAINS.map((domain) => {
                const active = selectedDomain === domain;
                return (
                  <button
                    key={domain}
                    type="button"
                    onClick={() => onSelectDomain(domain)}
                    className={`relative whitespace-nowrap rounded-xl px-4 py-2 font-mono text-xs transition-colors ${
                      active ? 'text-white font-semibold' : 'text-slate-600 hover:text-deep-navy'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="domainFilterPill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-electric shadow-[0_4px_14px_rgba(59,130,246,0.3)]"
                      />
                    )}
                    <span className="relative z-10">{domain}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filtered Domain Projects Grid */}
          <motion.div
            layout
            className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredDomainProjects.map((proj) => (
                <motion.div
                  key={proj.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col justify-between"
                >
                  <div>
                    {proj.image && (
                      <div className="mb-4 overflow-hidden rounded-xl bg-platinum">
                        <img
                          src={proj.image}
                          alt={proj.title}
                          className="w-full h-52 sm:h-60 object-cover object-top"
                        />
                      </div>
                    )}
                    <div className="flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => openProjectPopup(proj)}
                        className="flex items-start gap-2.5 text-left group"
                      >
                        <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-electric/10 font-space text-xs font-extrabold text-electric">
                          {proj.number}
                        </span>
                        <h4 className="font-space text-lg font-bold text-deep-navy group-hover:text-electric transition-colors">
                          {proj.title}
                        </h4>
                      </button>
                      <span className="shrink-0 rounded-full border border-slate-200 bg-platinum px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600">
                        {proj.status}
                      </span>
                    </div>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
                    <button
                      type="button"
                      onClick={() => openProjectPopup(proj)}
                      className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-electric hover:underline"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 hover:text-deep-navy"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>Repo</span>
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
