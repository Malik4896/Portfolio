import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Cloud,
  Container,
  Server,
  Layers,
  ShieldCheck,
  Workflow,
  BarChart3,
  Database,
  BrainCircuit,
} from 'lucide-react';
import { EDUCATION_DATA, EXPERIENCE_DATA } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function CloudVisual() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-platinum p-5 sm:p-6">
      <p className="font-mono text-[11px] uppercase tracking-widest text-electric mb-4">
        Infrastructure &amp; Deployment Pipeline
      </p>
      <div className="grid grid-cols-3 gap-3 text-center font-mono text-xs">
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <Cloud className="mx-auto h-5 w-5 text-electric" />
          <span className="mt-2 block text-deep-navy font-semibold">AWS Metrics</span>
          <span className="text-[10px] text-slate-500">EC2 · S3</span>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <Container className="mx-auto h-5 w-5 text-electric" />
          <span className="mt-2 block text-deep-navy font-semibold">Docker</span>
          <span className="text-[10px] text-slate-500">Containers</span>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <Server className="mx-auto h-5 w-5 text-electric" />
          <span className="mt-2 block text-deep-navy font-semibold">Terraform</span>
          <span className="text-[10px] text-slate-500">IaC Provisioning</span>
        </div>
      </div>
    </div>
  );
}

function ArchitectureVisual() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-platinum p-5 sm:p-6 space-y-2.5">
      <p className="font-mono text-[11px] uppercase tracking-widest text-electric mb-3">
        Layered Full-Stack Architecture
      </p>
      <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 font-mono text-xs">
        <span className="flex items-center gap-2 text-deep-navy font-semibold">
          <Layers className="h-4 w-4 text-electric" />
          Frontend UI Layer
        </span>
        <span className="text-slate-500">React.js · Tailwind</span>
      </div>
      <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 font-mono text-xs">
        <span className="flex items-center gap-2 text-deep-navy font-semibold">
          <Workflow className="h-4 w-4 text-electric" />
          Backend API Layer
        </span>
        <span className="text-slate-500">Node.js · Express.js</span>
      </div>
      <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 font-mono text-xs">
        <span className="flex items-center gap-2 text-deep-navy font-semibold">
          <ShieldCheck className="h-4 w-4 text-emerald-600" />
          Access &amp; Workflows
        </span>
        <span className="text-slate-500">Role-Based Access</span>
      </div>
    </div>
  );
}

function DataScienceVisual() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-platinum p-5 sm:p-6">
      <p className="font-mono text-[11px] uppercase tracking-widest text-electric mb-4">
        Data Science &amp; Analytics Pipeline
      </p>
      <div className="grid grid-cols-3 gap-3 text-center font-mono text-xs">
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <Database className="mx-auto h-5 w-5 text-electric" />
          <span className="mt-2 block text-deep-navy font-semibold">Preprocessing</span>
          <span className="text-[10px] text-slate-500">Python · Pandas</span>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <BrainCircuit className="mx-auto h-5 w-5 text-electric" />
          <span className="mt-2 block text-deep-navy font-semibold">ML Models</span>
          <span className="text-[10px] text-slate-500">Scikit-learn</span>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <BarChart3 className="mx-auto h-5 w-5 text-electric" />
          <span className="mt-2 block text-deep-navy font-semibold">Insights</span>
          <span className="text-[10px] text-slate-500">EDA · Analytics</span>
        </div>
      </div>
    </div>
  );
}

export default function Education({ onOpenPopup }) {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const expTimelineRef = useRef(null);
  const [hoveredExpId, setHoveredExpId] = useState(null);

  const { scrollYProgress: expScrollProgress } = useScroll({
    target: expTimelineRef,
    offset: ['start 78%', 'end 65%'],
  });
  const expLineScaleY = useSpring(expScrollProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (pathRef.current) {
        const length = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'bottom 65%',
            scrub: 0.6,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-24 lg:py-32 text-deep-navy border-t border-slate-200"
    >
      <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <p className="inline-flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-electric">
            <span className="inline-flex items-center justify-center rounded-md bg-electric/10 px-2 py-0.5 font-space text-sm font-extrabold tracking-normal text-electric">
              04
            </span>
            <span>Education &amp; Experience</span>
          </p>
          <h2 className="mt-3 font-space text-section-clamp font-bold tracking-tight text-deep-navy">
            Education &amp; Experience.
          </h2>
        </motion.div>

        {/* PART 1: EDUCATION */}
        <div className="relative mt-14">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-electric mb-8">
            Academic Pathway
          </p>

          {/* Animated SVG Pathway on Desktop */}
          <svg
            className="pointer-events-none absolute left-1/2 top-10 hidden h-full w-48 -translate-x-1/2 lg:block"
            viewBox="0 0 180 520"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M90 10 C 20 140, 160 280, 90 510"
              stroke="#E2E8F0"
              strokeWidth="2"
            />
            <path
              ref={pathRef}
              d="M90 10 C 20 140, 160 280, 90 510"
              stroke="#3B82F6"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>

          <div className="space-y-12 lg:space-y-16">
            {EDUCATION_DATA.map((edu, index) => {
              const isLeft = index % 2 === 0;
              return (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center"
                >
                  {/* Oversized Year Typography */}
                  <div
                    className={`lg:col-span-5 ${
                      isLeft ? 'lg:text-right lg:pr-12' : 'lg:order-2 lg:pl-12'
                    }`}
                  >
                    <span className="font-mono text-xs uppercase tracking-widest text-electric block">
                      {edu.milestone}
                    </span>
                    <span className="mt-1 block font-space text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tighter text-deep-navy">
                      {edu.period}
                    </span>
                  </div>

                  {/* Clickable Milestone Panel */}
                  <div
                    className={`lg:col-span-7 ${
                      isLeft ? 'lg:pl-8' : 'lg:order-1 lg:pr-8'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        onOpenPopup({
                          type: 'education',
                          eyebrow: edu.milestone,
                          data: edu,
                        })
                      }
                      className="group w-full rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 text-left shadow-[0_18px_45px_rgba(16,24,39,0.05)] transition-all hover:-translate-y-1 hover:border-electric hover:shadow-[0_24px_55px_rgba(59,130,246,0.12)] focus:outline-none focus-visible:ring-2 focus-visible:ring-electric"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`rounded-full px-3 py-1 font-mono text-xs font-semibold ${
                            edu.status === 'Pursuing'
                              ? 'bg-electric/10 text-electric'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {edu.status}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-400 group-hover:text-electric">
                          <span>Inspect Details</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>

                      <h3 className="mt-4 font-space text-2xl sm:text-3xl font-bold text-deep-navy group-hover:text-electric transition-colors">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-base font-semibold text-electric">{edu.field}</p>
                      <p className="mt-3 text-sm sm:text-base font-medium text-deep-navy">
                        {edu.institution}
                      </p>
                      <p className="mt-1 text-sm text-slate-500">{edu.affiliation}</p>

                      <div className="mt-5 inline-flex items-center rounded-xl border border-slate-200 bg-platinum px-4 py-2 font-mono text-xs sm:text-sm font-semibold text-deep-navy">
                        {edu.score}
                      </div>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* PART 2: EXPERIENCE */}
        <div id="experience" className="mt-24 border-t border-slate-200 pt-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-electric">
              Professional Pathway
            </p>
            <h3 className="mt-2 font-space text-2xl sm:text-3xl font-bold text-deep-navy">
              Experience Beyond the Classroom.
            </h3>
          </motion.div>

          <div ref={expTimelineRef} className="relative mt-10 pl-10 sm:pl-14">
            {/* Left-Side Vertical Timeline Track */}
            <div
              className="pointer-events-none absolute left-3.5 sm:left-5 top-4 bottom-4 w-0.5 bg-slate-200 rounded-full"
              aria-hidden="true"
            />
            {/* Moving Scroll-Driven Timeline Fill */}
            <motion.div
              style={{ scaleY: expLineScaleY, transformOrigin: 'top' }}
              className="pointer-events-none absolute left-3.5 sm:left-5 top-4 bottom-4 w-0.5 rounded-full bg-gradient-to-b from-electric via-blue-500 to-cyan shadow-[0_0_12px_rgba(59,130,246,0.55)]"
              aria-hidden="true"
            />

            <div className="space-y-8">
              {EXPERIENCE_DATA.map((exp, index) => {
                const isHovered = hoveredExpId === exp.id;
                return (
                  <div
                    key={exp.id}
                    onMouseEnter={() => setHoveredExpId(exp.id)}
                    onMouseLeave={() => setHoveredExpId(null)}
                    className="relative"
                  >
                    {/* Timeline Point / Node on the Left */}
                    <motion.button
                      type="button"
                      onClick={() =>
                        onOpenPopup({
                          type: 'experience',
                          eyebrow: `Internship ${exp.index}`,
                          data: exp,
                        })
                      }
                      initial={{ scale: 0.6, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: '-60px' }}
                      whileHover={{ scale: 1.18 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 18, delay: index * 0.08 }}
                      aria-label={`Inspect ${exp.company} internship`}
                      className={`absolute -left-10 sm:-left-14 top-8 z-10 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full border-2 font-space text-xs font-extrabold transition-all duration-300 ${
                        isHovered
                          ? 'border-electric bg-electric text-white shadow-[0_0_22px_rgba(59,130,246,0.55)]'
                          : 'border-electric bg-white text-electric shadow-[0_4px_14px_rgba(59,130,246,0.2)]'
                      }`}
                    >
                      {/* Pulsing Ripple Ring Effect */}
                      <span
                        className={`pointer-events-none absolute inset-0 rounded-full border border-electric/50 ${
                          isHovered ? 'animate-ping opacity-75' : 'animate-pulse opacity-40'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="relative z-10">{exp.index}</span>
                    </motion.button>

                    <motion.article
                      initial={{ opacity: 0, x: 18, y: 12 }}
                      whileInView={{ opacity: 1, x: 0, y: 0 }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{ duration: 0.5, delay: index * 0.08 }}
                      className={`rounded-3xl border bg-white p-6 sm:p-10 transition-all duration-300 ${
                        isHovered
                          ? 'border-electric shadow-[0_18px_42px_rgba(59,130,246,0.12)]'
                          : 'border-slate-200 shadow-[0_14px_36px_rgba(16,24,39,0.05)]'
                      }`}
                    >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                  {/* Left Info */}
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-electric">
                        <span className="inline-flex items-center justify-center rounded-md bg-electric/10 px-2 py-0.5 font-space text-sm font-extrabold text-electric">
                          {exp.index}
                        </span>
                        <span>EXPERIENCE</span>
                      </span>
                      <span className="font-mono text-xs text-slate-500">{exp.duration}</span>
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
                      <h4 className="font-space text-2xl sm:text-3xl font-bold text-deep-navy group-hover:text-electric transition-colors inline-flex items-center gap-2">
                        <span>{exp.company}</span>
                        <ArrowUpRight className="h-5 w-5 opacity-60 group-hover:opacity-100" />
                      </h4>
                    </button>

                    <p className="mt-1 font-display text-lg font-semibold text-electric">
                      {exp.role}
                    </p>

                    <ul className="mt-5 space-y-2 text-sm text-slate-600">
                      {exp.responsibilities.map((r) => (
                        <li key={r} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-slate-200 bg-platinum px-3 py-1 font-mono text-xs text-deep-navy"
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
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
