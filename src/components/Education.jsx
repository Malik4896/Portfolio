import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function Education({ onOpenPopup }) {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);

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
      className="relative overflow-hidden bg-platinum py-24 lg:py-32 text-deep-navy"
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
            <span>Academic Pathway</span>
          </p>
          <h2 className="mt-3 font-space text-section-clamp font-bold tracking-tight text-deep-navy">
            The Foundation of My Journey.
          </h2>
        </motion.div>

        {/* Dimensional Academic Pathway */}
        <div className="relative mt-16">
          {/* Animated SVG Pathway on Desktop */}
          <svg
            className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-48 -translate-x-1/2 lg:block"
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

          <div className="space-y-12 lg:space-y-20">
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
      </div>
    </section>
  );
}
