import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, AlertCircle, ArrowUpRight } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Contact({ onOpenPopup }) {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setError('Please complete all fields before sending your message.');
      return;
    }
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
    if (!emailValid) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');

    const mailtoSubject = encodeURIComponent(`[Portfolio] ${form.subject.trim()}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${form.fullName.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-midnight py-24 lg:py-32 text-platinum border-t border-white/10"
    >
      {/* Subtle Ambient Glow */}
      <div
        className="pointer-events-none absolute -bottom-32 left-1/3 h-[500px] w-[500px] rounded-full bg-electric/15 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <p className="inline-flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan">
                <span className="inline-flex items-center justify-center rounded-md bg-electric/20 px-2 py-0.5 font-space text-sm font-extrabold tracking-normal text-cyan">
                  07
                </span>
                <span>Communication</span>
              </p>
              <h2 className="mt-3 font-space text-section-clamp font-bold tracking-tight text-white">
                Have an Idea?
                <span className="block text-electric">Let&apos;s Build It.</span>
              </h2>
              <p className="mt-5 text-[15px] sm:text-[17px] leading-relaxed text-silver">
                I am open to AI/ML internships, entry-level engineering roles, and opportunities to
                collaborate on innovative technology projects.
              </p>

              {/* Interactive Contact Elements */}
              <div className="mt-8 space-y-3 border-t border-white/10 pt-8">
                <button
                  type="button"
                  onClick={() =>
                    onOpenPopup({
                      type: 'contactItem',
                      eyebrow: 'Email Contact',
                      data: {
                        kind: 'email',
                        title: 'Email Abdul Malik B J',
                        value: PERSONAL_INFO.email,
                        copyValue: PERSONAL_INFO.email,
                        copyLabel: 'Copy Email',
                        href: `mailto:${PERSONAL_INFO.email}`,
                        actionLabel: 'Send Email',
                      },
                    })
                  }
                  className="group flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left transition-colors hover:border-cyan"
                >
                  <span className="flex items-center gap-3 text-sm text-white">
                    <Mail className="h-4 w-4 text-cyan" />
                    <span>{PERSONAL_INFO.email}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-silver group-hover:text-cyan" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onOpenPopup({
                      type: 'contactItem',
                      eyebrow: 'Phone Contact',
                      data: {
                        kind: 'phone',
                        title: 'Phone Number',
                        value: PERSONAL_INFO.phone,
                        copyValue: PERSONAL_INFO.phone,
                        copyLabel: 'Copy Number',
                        href: 'tel:+917550365320',
                        actionLabel: 'Call Now',
                      },
                    })
                  }
                  className="group flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left transition-colors hover:border-cyan"
                >
                  <span className="flex items-center gap-3 text-sm text-white">
                    <Phone className="h-4 w-4 text-cyan" />
                    <span>{PERSONAL_INFO.phone}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-silver group-hover:text-cyan" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onOpenPopup({
                      type: 'contactItem',
                      eyebrow: 'Location',
                      data: {
                        kind: 'location',
                        title: 'Based in Chennai',
                        value: PERSONAL_INFO.location,
                        subtitle:
                          'Available for on-site, hybrid, and remote AI/ML internships and engineering opportunities.',
                      },
                    })
                  }
                  className="group flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left transition-colors hover:border-cyan"
                >
                  <span className="flex items-center gap-3 text-sm text-white">
                    <MapPin className="h-4 w-4 text-cyan" />
                    <span>{PERSONAL_INFO.location}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-silver group-hover:text-cyan" />
                </button>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 pt-6 border-t border-white/10">
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white hover:border-cyan"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white hover:border-cyan"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Right Side — Floating Glass Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-white/15 bg-deep-navy/70 p-6 sm:p-10 backdrop-blur-xl shadow-2xl space-y-5"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs uppercase tracking-wider text-silver"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Your full name"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-midnight/80 px-4 py-3 text-sm text-white placeholder:text-silver/50 focus:border-electric focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs uppercase tracking-wider text-silver"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-midnight/80 px-4 py-3 text-sm text-white placeholder:text-silver/50 focus:border-electric focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs uppercase tracking-wider text-silver"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="AI/ML Internship Opportunity"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-midnight/80 px-4 py-3 text-sm text-white placeholder:text-silver/50 focus:border-electric focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs uppercase tracking-wider text-silver"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about the role, project, or collaboration..."
                  className="mt-2 w-full rounded-xl border border-white/10 bg-midnight/80 px-4 py-3 text-sm text-white placeholder:text-silver/50 focus:border-electric focus:outline-none resize-y"
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-200">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 rounded-xl bg-electric px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(59,130,246,0.35)] hover:bg-blue-500"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </motion.button>
                <span className="font-mono text-[11px] text-silver">
                  Opens your default email client to {PERSONAL_INFO.email}
                </span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
