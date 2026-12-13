import React from 'react';
import { Download, ArrowRight, Github, Linkedin, Mail, MapPin, MoveDown } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-inner content-width">
        <div className="hero-copy">
          <p className="eyebrow"><span className="availability-dot" />Open to opportunities <span className="eyebrow-divider">·</span><MapPin size={15} />{personalInfo.location}</p>
          <p className="hero-kicker">Hello, I’m</p>
          <h1>{personalInfo.name}<span>AI/ML Engineer<br className="desktop-break" /> <span className="hero-title-divider">|</span> Software Developer</span></h1>
          <p className="hero-description">Transforming data into meaningful insights and building practical technology solutions.</p>
          <p className="hero-education">Final-year B.Tech · Artificial Intelligence &amp; Data Science · CGPA 8.20</p>
          <div className="hero-actions">
            <a href="#projects" className="button button-primary">View My Projects<ArrowRight size={17} /></a>
            <a href={personalInfo.resumePath} download="Abdul_Malik_B_J_Resume.pdf" className="button button-secondary"><Download size={17} />Download Resume</a>
            <a href="#contact" className="button button-text">Contact Me</a>
          </div>
          <div className="hero-socials" aria-label="Social links">
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={18} />LinkedIn</a>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer"><Github size={18} />GitHub</a>
            <a href={`mailto:${personalInfo.email}`}><Mail size={18} />Email</a>
          </div>
        </div>
        <div className="hero-portrait">
          <div className="portrait-frame"><img src={personalInfo.photoPath} alt={`${personalInfo.name} portrait`} loading="eager" /></div>
          <div className="portrait-note"><span className="portrait-note-mark">AMBJ</span><span><strong>Abdul Malik B J</strong><small>Artificial Intelligence &amp; Data Science</small></span></div>
        </div>
        <a className="hero-scroll" href="#about"><MoveDown size={16} />Scroll to explore</a>
      </div>
    </section>
  );
}
