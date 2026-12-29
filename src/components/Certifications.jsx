import React from 'react';
import { motion } from 'framer-motion';
import { Award, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { CERTIFICATIONS_DATA } from '../data/portfolioData';

function IssuerBadge({ code }) {
  switch (code) {
    case 'NPTEL':
      return (
        <span className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-1 font-space text-xs font-bold tracking-wider text-amber-800">
          NPTEL
        </span>
      );
    case 'IBM':
      return (
        <span className="rounded-lg border border-slate-200 bg-platinum px-3 py-1 font-mono text-xs font-bold tracking-widest text-[#0F62FE]">
          IBM
        </span>
      );
    case 'GCP':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-platinum px-3 py-1 font-space text-xs font-semibold text-deep-navy">
          <span className="inline-flex gap-0.5" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4285F4]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#EA4335]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#FBBC05]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#34A853]" />
          </span>
          Google Cloud
        </span>
      );
    case 'AWS':
      return (
        <span className="rounded-lg border border-slate-200 bg-platinum px-3 py-1 font-space text-xs font-bold text-[#232F3E]">
          AWS
        </span>
      );
    default:
      return null;
  }
}

export default function Certifications({ onOpenPopup }) {
  const featured = CERTIFICATIONS_DATA.find((c) => c.featured);
  const others = CERTIFICATIONS_DATA.filter((c) => !c.featured);

  return (
    <section
      id="certifications"
      className="relative overflow-hidden bg-platinum py-24 lg:py-32 text-deep-navy border-t border-slate-200"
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
              06
            </span>
            <span>Digital Achievement Gallery</span>
          </p>
          <h2 className="mt-3 font-space text-section-clamp font-bold tracking-tight text-deep-navy">
            Learning Never Stops.
          </h2>
          <p className="mt-3 text-[15px] sm:text-[17px] text-slate-600 leading-relaxed">
            Professional learning and achievements across artificial intelligence, generative AI,
            and cloud computing.
          </p>
        </motion.div>

        {/* Featured NPTEL Elite Panel (White Theme + Compact 69% Score) */}
        {featured && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -4, scale: 1.005 }}
            onClick={() =>
              onOpenPopup({
                type: 'certification',
                eyebrow: 'Featured Achievement',
                data: featured,
              })
            }
            className="group mt-12 w-full rounded-3xl border border-amber-300/80 bg-white p-6 sm:p-8 text-left shadow-[0_18px_45px_rgba(16,24,39,0.05)] transition-all hover:border-amber-400 hover:shadow-[0_22px_55px_rgba(212,175,55,0.14)] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <IssuerBadge code={featured.issuerCode} />
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 font-mono text-xs font-bold tracking-widest text-amber-800">
                    <Award className="h-3.5 w-3.5 text-amber-600" />
                    <span>ELITE</span>
                  </span>
                </div>

                <h3 className="mt-4 font-space text-2xl sm:text-3xl font-bold text-deep-navy group-hover:text-electric transition-colors">
                  {featured.title}
                </h3>
                <p className="mt-1.5 font-mono text-xs sm:text-sm text-slate-500">
                  {featured.issuer} · {featured.domain} · {featured.status}
                </p>
              </div>

              <div className="flex items-center gap-4 sm:text-right">
                <div className="inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2">
                  <span className="font-space text-lg sm:text-xl font-bold text-amber-700 leading-none">
                    {featured.score}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    Score
                  </span>
                </div>
                <ArrowUpRight className="h-5 w-5 text-slate-400 group-hover:text-electric group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
            </div>
          </motion.button>
        )}

        {/* Floating White Credential Panels */}
        <div
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3"
          style={{ perspective: '1000px' }}
        >
          {others.map((cert, index) => (
            <motion.button
              key={cert.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              whileHover={{ y: -5, rotateX: 2, rotateY: -2 }}
              onClick={() =>
                onOpenPopup({
                  type: 'certification',
                  eyebrow: 'Professional Credential',
                  data: cert,
                })
              }
              className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-[0_12px_32px_rgba(16,24,39,0.04)] transition-all hover:border-electric hover:shadow-[0_18px_40px_rgba(59,130,246,0.1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-electric"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <IssuerBadge code={cert.issuerCode} />
                  <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-electric transition-colors" />
                </div>
                <h3 className="mt-5 font-space text-xl font-bold text-deep-navy group-hover:text-electric transition-colors">
                  {cert.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-500">{cert.issuer}</p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4 font-mono text-xs">
                <span className="text-deep-navy font-medium">{cert.domain}</span>
                <span className="inline-flex items-center gap-1 text-electric font-medium">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>{cert.date}</span>
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
