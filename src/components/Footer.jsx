import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="content-width footer-inner">
        <a href="#home" className="footer-brand"><span className="brand-mark">AMBJ</span><span><strong>Abdul Malik B J</strong><small>AI/ML Engineer · Software Developer</small></span></a>
        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#contact">Contact</a>
        </nav>
        <div className="footer-socials">
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <a href={`mailto:${personalInfo.email}`} aria-label="Email"><Mail size={18} /></a>
          <a href="#home" aria-label="Back to top"><ArrowUp size={18} /></a>
        </div>
      </div>
      <div className="content-width footer-bottom"><span>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</span><span>Made with care in Chennai.</span></div>
    </footer>
  );
}
