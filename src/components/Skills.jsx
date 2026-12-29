import React, { useState, useRef, useEffect, Suspense, lazy } from 'react';
import { motion, useInView } from 'framer-motion';
import { Sparkles, ArrowUpRight, Wrench } from 'lucide-react';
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

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }
  }, []);

  const activeCluster =
    SKILL_CLUSTERS.find((c) => c.id === selectedClusterId) || SKILL_CLUSTERS[0];

  const handleSkillClick = (skillName, categoryTitle) => {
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
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-electric">
            02 // 3D Technology Universe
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

          {/* Right: Readable Selected Cluster Panel */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-[0_18px_45px_rgba(16,24,39,0.05)]">
              <span className="font-mono text-xs uppercase tracking-widest text-electric">
                Active Cluster
              </span>
              <h3 className="mt-2 font-space text-2xl sm:text-3xl font-bold text-deep-navy">
                {activeCluster.title}
              </h3>
              <p className="mt-2 text-xs font-mono text-slate-500">
                Click any technology below for contextual project &amp; experience details.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {activeCluster.skills.map((skill) => (
                  <motion.button
                    key={skill}
                    type="button"
                    whileHover={{ scale: 1.04, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleSkillClick(skill, activeCluster.title)}
                    className="group inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-platinum px-3.5 py-2 font-mono text-xs font-medium text-deep-navy transition-colors hover:border-electric hover:bg-white hover:text-electric"
                  >
                    <span>{skill}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-50 group-hover:opacity-100" />
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Development Tools & Fundamentals */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-500">
                <Wrench className="h-3.5 w-3.5 text-electric" />
                <span>Development Tools &amp; CS Fundamentals</span>
              </div>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {DEV_TOOLS_SKILLS.map((tool) => (
                  <button
                    key={tool}
                    type="button"
                    onClick={() => handleSkillClick(tool, 'Development Tools')}
                    className="rounded-lg border border-slate-200 bg-platinum px-3 py-1.5 font-mono text-xs text-deep-navy transition-colors hover:border-electric hover:text-electric"
                  >
                    {tool}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
