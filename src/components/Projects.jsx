import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Clock,
} from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import {
  FEATURED_PROJECTS,
  PROJECT_DOMAINS,
  DOMAIN_DESCRIPTIONS,
  PRESCIENTIQ_MODELS,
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

  const prescient = enrichedFeatured.find((p) => p.id === 'prescientiq');
  const c2x = enrichedFeatured.find((p) => p.id === 'c2x');
  const workforge = enrichedFeatured.find((p) => p.id === 'work-forge');

  const filteredDomainProjects = useMemo(() => {
    if (selectedDomain === 'All Projects') return enrichedFeatured;
    return enrichedFeatured.filter((p) => p.domains.includes(selectedDomain));
  }, [selectedDomain, enrichedFeatured]);

  const openProjectPopup = (project) => {
    onOpenPopup({
      type: 'project',
      eyebrow: `Project // ${project.number}`,
      data: project,
    });
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-midnight py-24 lg:py-32 text-platinum"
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
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan">
            03 // Engineering Exhibition
          </p>
          <h2 className="mt-3 font-space text-section-clamp font-bold tracking-tight text-white">
            Ideas Engineered Into Reality.
          </h2>
          <p className="mt-3 text-[15px] sm:text-[17px] text-silver leading-relaxed">
            Explore my work across artificial intelligence, data science, software development, and
            emerging technologies.
          </p>
        </motion.div>

        {/* FEATURED EXHIBITION 01 — PrescientIQ */}
        {prescient && (
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55 }}
            className="mt-14 relative rounded-3xl border border-white/15 bg-deep-navy/80 p-6 sm:p-10 lg:p-12 overflow-hidden"
          >
            <span
              className="pointer-events-none absolute right-6 top-2 font-space text-[110px] sm:text-[160px] font-bold text-white/[0.03] leading-none select-none"
              aria-hidden="true"
            >
              01
            </span>

            <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-cyan">
                    FEATURED EXHIBITION // 01
                  </span>
                  {prescient.domains.map((d) => (
                    <span
                      key={d}
                      className="rounded-md border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-silver"
                    >
                      {d}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => openProjectPopup(prescient)}
                  className="mt-4 text-left group focus:outline-none"
                >
                  <h3 className="font-space text-2xl sm:text-3xl lg:text-4xl font-bold text-white group-hover:text-cyan transition-colors">
                    {prescient.title}
                  </h3>
                </button>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-silver">
                  {prescient.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {prescient.techStack.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-white/10 bg-midnight/80 px-3 py-1 font-mono text-xs text-platinum"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => openProjectPopup(prescient)}
                    className="inline-flex items-center gap-2 rounded-xl bg-electric px-5 py-3 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  {prescient.githubUrl && (
                    <a
                      href={prescient.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-xs sm:text-sm font-semibold text-white transition-colors hover:border-cyan"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Floating 3D Dashboard Composition with 4 Clickable ML Model Nodes */}
              <div
                className="lg:col-span-6"
                style={{ perspective: '1100px' }}
              >
                <motion.div
                  whileHover={{ rotateY: -3, rotateX: 2 }}
                  transition={{ type: 'spring', stiffness: 180, damping: 20 }}
                  className="rounded-2xl border border-white/15 bg-midnight/90 p-5 sm:p-6 shadow-[0_28px_60px_rgba(0,0,0,0.55)]"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="font-mono text-xs text-cyan">
                      PrescientIQ // 4 Connected Python ML Models
                    </span>
                    <span className="font-mono text-[10px] text-silver">
                      Click model to inspect
                    </span>
                  </div>

                  {prescient.image && (
                    <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-deep-navy">
                      <img
                        src={prescient.image}
                        alt={prescient.title}
                        className="w-full h-44 sm:h-52 object-cover object-top"
                      />
                    </div>
                  )}

                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {PRESCIENTIQ_MODELS.map((model) => (
                      <button
                        key={model.id}
                        type="button"
                        onClick={() =>
                          onOpenPopup({
                            type: 'mlModel',
                            eyebrow: 'PrescientIQ ML Pipeline',
                            data: model,
                          })
                        }
                        className="group rounded-xl border border-white/10 bg-white/[0.03] p-4 text-left transition-all hover:-translate-y-0.5 hover:border-cyan/60 hover:bg-electric/10"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] text-electric">{model.tag}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-silver group-hover:text-cyan" />
                        </div>
                        <p className="mt-2 font-space text-sm font-bold text-white group-hover:text-cyan">
                          {model.name}
                        </p>
                      </button>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.article>
        )}

        {/* FEATURED EXHIBITION 02 & 03 — C2X (Dimensional IDE) & WORK-FORGE (Layered Architecture) */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Project 02 — C2X */}
          {c2x && (
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5 }}
              className="relative flex flex-col justify-between rounded-3xl border border-white/15 bg-deep-navy/70 p-6 sm:p-8 overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-cyan">PROJECT // 02</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-0.5 font-mono text-[11px] text-amber-300">
                    <Clock className="h-3 w-3" />
                    <span>{c2x.status}</span>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => openProjectPopup(c2x)}
                  className="mt-3 text-left group"
                >
                  <h3 className="font-space text-2xl font-bold text-white group-hover:text-cyan transition-colors">
                    {c2x.title}
                  </h3>
                </button>
                <p className="mt-2.5 text-sm text-silver leading-relaxed">{c2x.description}</p>

                {c2x.image && (
                  <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-midnight">
                    <img
                      src={c2x.image}
                      alt={c2x.title}
                      className="w-full h-48 object-cover object-top"
                    />
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {c2x.techStack.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-white/10 bg-midnight/80 px-2.5 py-1 font-mono text-[11px] text-silver"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => openProjectPopup(c2x)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-electric px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
                >
                  <span>View Project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.article>
          )}

          {/* Project 03 — WORK-FORGE */}
          {workforge && (
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="relative flex flex-col justify-between rounded-3xl border border-white/15 bg-deep-navy/70 p-6 sm:p-8 overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-cyan">PROJECT // 03</span>
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-0.5 font-mono text-[11px] text-silver">
                    {workforge.status}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => openProjectPopup(workforge)}
                  className="mt-3 text-left group"
                >
                  <h3 className="font-space text-2xl font-bold text-white group-hover:text-cyan transition-colors">
                    {workforge.title}
                  </h3>
                </button>
                <p className="mt-2.5 text-sm text-silver leading-relaxed">
                  {workforge.description}
                </p>

                {workforge.image && (
                  <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-midnight">
                    <img
                      src={workforge.image}
                      alt={workforge.title}
                      className="w-full h-48 object-cover object-top"
                    />
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {workforge.techStack.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-white/10 bg-midnight/80 px-2.5 py-1 font-mono text-[11px] text-silver"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  {workforge.githubUrl && (
                    <a
                      href={workforge.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:border-cyan"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => openProjectPopup(workforge)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-electric px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          )}
        </div>

        {/* DOMAIN-BASED PROJECT EXPLORER */}
        <div className="mt-20 border-t border-white/10 pt-14">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">
                Domain-Based Explorer
              </p>
              <h3 className="mt-2 font-space text-2xl sm:text-3xl font-bold text-white">
                Filter Projects by Engineering Domain
              </h3>
              <p className="mt-1.5 text-sm text-silver">
                {DOMAIN_DESCRIPTIONS[selectedDomain]}
              </p>
            </div>
            <span className="font-mono text-xs text-cyan shrink-0">
              Showing {filteredDomainProjects.length} Projects
            </span>
          </div>

          {/* Animated Segmented Domain Navigation */}
          <div className="mt-6 -mx-5 px-5 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar">
            <div className="inline-flex items-center gap-1.5 rounded-2xl border border-white/10 bg-deep-navy/80 p-1.5">
              {PROJECT_DOMAINS.map((domain) => {
                const active = selectedDomain === domain;
                return (
                  <button
                    key={domain}
                    type="button"
                    onClick={() => onSelectDomain(domain)}
                    className={`relative whitespace-nowrap rounded-xl px-4 py-2 font-mono text-xs transition-colors ${
                      active ? 'text-white font-semibold' : 'text-silver hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="domainFilterPill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-electric shadow-[0_0_16px_rgba(59,130,246,0.35)]"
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
            className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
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
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-deep-navy/60 p-6 hover:border-electric/50 transition-colors"
                >
                  <div>
                    {proj.image && (
                      <div className="mb-4 overflow-hidden rounded-xl border border-white/10 bg-midnight">
                        <img
                          src={proj.image}
                          alt={proj.title}
                          className="w-full h-40 object-cover object-top"
                        />
                      </div>
                    )}
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-cyan">#{proj.number}</span>
                      <span className="font-mono text-[11px] text-silver">{proj.status}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => openProjectPopup(proj)}
                      className="mt-2.5 text-left group"
                    >
                      <h4 className="font-space text-lg font-bold text-white group-hover:text-cyan transition-colors">
                        {proj.title}
                      </h4>
                    </button>
                    <p className="mt-2 text-sm text-silver line-clamp-3">{proj.description}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {proj.techStack.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="rounded border border-white/10 bg-midnight px-2 py-0.5 font-mono text-[11px] text-platinum"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() => openProjectPopup(proj)}
                      className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-cyan hover:underline"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-silver hover:text-white"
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
