import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Cloud, Container, Server, Layers, ShieldCheck, Workflow, BarChart3, Database, BrainCircuit } from 'lucide-react';
import { EXPERIENCE_DATA } from '../data/portfolioData';

function CloudVisual() {
  return (
    <div className="rounded-2xl border border-white/10 bg-midnight/90 p-5 sm:p-6">
      <p className="font-mono text-[11px] uppercase tracking-widest text-cyan mb-4">
        Infrastructure &amp; Deployment Pipeline
      </p>
      <div className="grid grid-cols-3 gap-3 text-center font-mono text-xs">
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
          <Cloud className="mx-auto h-5 w-5 text-electric" />
          <span className="mt-2 block text-white font-semibold">AWS Metrics</span>
          <span className="text-[10px] text-silver">EC2 · S3</span>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
          <Container className="mx-auto h-5 w-5 text-cyan" />
          <span className="mt-2 block text-white font-semibold">Docker</span>
          <span className="text-[10px] text-silver">Containers</span>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
          <Server className="mx-auto h-5 w-5 text-electric" />
          <span className="mt-2 block text-white font-semibold">Terraform</span>
          <span className="text-[10px] text-silver">IaC Provisioning</span>
        </div>
      </div>
    </div>
  );
}

function ArchitectureVisual() {
  return (
    <div className="rounded-2xl border border-white/10 bg-midnight/90 p-5 sm:p-6 space-y-2.5">
      <p className="font-mono text-[11px] uppercase tracking-widest text-cyan mb-3">
        Layered Full-Stack Architecture
      </p>
      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 font-mono text-xs">
        <span className="flex items-center gap-2 text-white">
          <Layers className="h-4 w-4 text-cyan" />
          Frontend UI Layer
        </span>
        <span className="text-silver">React.js · Tailwind</span>
      </div>
      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 font-mono text-xs">
        <span className="flex items-center gap-2 text-white">
          <Workflow className="h-4 w-4 text-electric" />
          Backend API Layer
        </span>
        <span className="text-silver">Node.js · Express.js</span>
      </div>
      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 font-mono text-xs">
        <span className="flex items-center gap-2 text-white">
          <ShieldCheck className="h-4 w-4 text-emerald-400" />
          Access &amp; Workflows
        </span>
        <span className="text-silver">Role-Based Access</span>
      </div>
    </div>
  );
}

function DataScienceVisual() {
  return (
    <div className="rounded-2xl border border-white/10 bg-midnight/90 p-5 sm:p-6">
      <p className="font-mono text-[11px] uppercase tracking-widest text-cyan mb-4">
        Data Science &amp; Analytics Pipeline
      </p>
      <div className="grid grid-cols-3 gap-3 text-center font-mono text-xs">
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
          <Database className="mx-auto h-5 w-5 text-electric" />
          <span className="mt-2 block text-white font-semibold">Preprocessing</span>
          <span className="text-[10px] text-silver">Python · Pandas</span>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
          <BrainCircuit className="mx-auto h-5 w-5 text-cyan" />
          <span className="mt-2 block text-white font-semibold">ML Models</span>
          <span className="text-[10px] text-silver">Scikit-learn</span>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
          <BarChart3 className="mx-auto h-5 w-5 text-electric" />
          <span className="mt-2 block text-white font-semibold">Insights</span>
          <span className="text-[10px] text-silver">EDA · Analytics</span>
        </div>
      </div>
    </div>
  );
}

export default function Experience({ onOpenPopup }) {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-midnight py-24 lg:py-32 text-platinum border-t border-white/10"
    >
      <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <p className="inline-flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan">
            <span className="inline-flex items-center justify-center rounded-md bg-electric/20 px-2 py-0.5 font-space text-sm font-extrabold tracking-normal text-cyan">
              05
            </span>
            <span>Professional Pathway</span>
          </p>
          <h2 className="mt-3 font-space text-section-clamp font-bold tracking-tight text-white">
            Experience Beyond the Classroom.
          </h2>
        </motion.div>

        <div className="mt-14 space-y-10">
          {EXPERIENCE_DATA.map((exp, index) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="rounded-3xl border border-white/15 bg-deep-navy/75 p-6 sm:p-10"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                {/* Left Info */}
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-cyan">
                      <span className="inline-flex items-center justify-center rounded-md bg-electric/20 px-2 py-0.5 font-space text-sm font-extrabold text-cyan">
                        {exp.index}
                      </span>
                      <span>EXPERIENCE</span>
                    </span>
                    <span className="font-mono text-xs text-silver">{exp.duration}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenPopup({
                        type: 'experience',
                        eyebrow: `Internship ${exp.index}`,
                        data: exp,
                      })
                    }
                    className="mt-3 text-left group focus:outline-none"
                  >
                    <h3 className="font-space text-2xl sm:text-3xl font-bold text-white group-hover:text-cyan transition-colors inline-flex items-center gap-2">
                      <span>{exp.company}</span>
                      <ArrowUpRight className="h-5 w-5 opacity-60 group-hover:opacity-100" />
                    </h3>
                  </button>

                  <p className="mt-1 font-display text-lg font-semibold text-electric">
                    {exp.role}
                  </p>

                  <ul className="mt-5 space-y-2 text-sm text-silver">
                    {exp.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-midnight/80 px-3 py-1 font-mono text-xs text-platinum"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Unique Composition per Internship */}
                <div className="lg:col-span-5">
                  {exp.visualType === 'cloud' ? (
                    <CloudVisual />
                  ) : exp.visualType === 'datascience' ? (
                    <DataScienceVisual />
                  ) : (
                    <ArchitectureVisual />
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
