import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, BarChart3, Code2, Cloud, ArrowUpRight } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/portfolioData';

const NODE_ICONS = {
  ai: Cpu,
  ds: BarChart3,
  swe: Code2,
  cloud: Cloud,
};

export default function About({ onOpenPopup }) {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-midnight py-24 lg:py-32 text-platinum border-y border-white/10"
    >
      {/* Subtle oversized background wordmark */}
      <span
        className="pointer-events-none absolute -right-12 top-16 select-none font-space text-[120px] lg:text-[180px] font-bold tracking-tighter text-white/[0.03] leading-none"
        aria-hidden="true"
      >
        IDENTITY
      </span>

      <div className="relative z-10 mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Left Column — Asymmetric Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <p className="inline-flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan">
              <span className="inline-flex items-center justify-center rounded-md bg-electric/20 px-2 py-0.5 font-space text-sm font-extrabold tracking-normal text-cyan">
                01
              </span>
              <span>Personal Identity</span>
            </p>
            <h2 className="mt-3 font-space text-section-clamp font-bold tracking-tight text-white">
              {ABOUT_CONTENT.heading}
            </h2>
            <p className="mt-2 font-display text-subhead-clamp font-bold text-silver">
              {ABOUT_CONTENT.secondaryHeading}
            </p>

            <div className="mt-8 space-y-5 text-[15px] sm:text-[17px] leading-relaxed text-silver">
              {ABOUT_CONTENT.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </motion.div>

          {/* Right Column — Interactive Layered Identity Composition */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl rounded-3xl border border-white/15 bg-deep-navy/80 p-6 sm:p-10 shadow-2xl">
              {/* Four Floating Interactive Identity Elements */}
              <div
                className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                style={{ perspective: '900px' }}
              >
                {ABOUT_CONTENT.identityNodes.map((node, index) => {
                  const Icon = NODE_ICONS[node.id] || Cpu;
                  const isHovered = hoveredId === node.id;

                  return (
                    <motion.button
                      key={node.id}
                      type="button"
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.06 }}
                      whileHover={{ y: -6, scale: 1.02 }}
                      onMouseEnter={() => setHoveredId(node.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onClick={() =>
                        onOpenPopup({
                          type: 'aboutDomain',
                          eyebrow: 'Core Engineering Pillar',
                          data: node,
                        })
                      }
                      className={`group relative flex flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric ${
                        isHovered
                          ? 'border-cyan bg-white/[0.06] shadow-[0_14px_30px_rgba(59,130,246,0.2)]'
                          : 'border-white/10 bg-midnight/70 hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-electric/15 text-cyan transition-colors group-hover:bg-electric group-hover:text-white">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-silver/60 group-hover:text-cyan">
                          {node.shortCode}
                        </span>
                      </div>

                      <div className="mt-5">
                        <h3 className="font-space text-lg font-bold text-white group-hover:text-cyan transition-colors">
                          {node.title}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-silver">
                          {node.description}
                        </p>
                      </div>

                      <div className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-cyan">
                        <span>Inspect Domain</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
