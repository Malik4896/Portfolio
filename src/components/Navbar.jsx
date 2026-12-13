import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navLinks.map(link => link.href.substring(1));
      const scrollPosition = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
      if (window.scrollY < 200) setActiveSection('home');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="nav-wrap">
        <a href="#home" className="brand" aria-label="Abdul Malik home">
          <span className="brand-mark">AM</span>
          <span className="brand-copy"><strong>Abdul Malik</strong><small>AI/ML &amp; Software</small></span>
        </a>
        <nav id="primary-navigation" className={`main-nav${isOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return <a key={link.name} href={link.href} aria-current={isActive ? 'location' : undefined}
              className={isActive ? 'active' : ''} onClick={() => setIsOpen(false)}>{link.name}</a>;
          })}
          <div className="mobile-socials">
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={17} />LinkedIn</a>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer"><Github size={17} />GitHub</a>
            <a href={`mailto:${personalInfo.email}`}><Mail size={17} />Email</a>
          </div>
        </nav>
        <div className="nav-socials">
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a href={`mailto:${personalInfo.email}`} aria-label="Email"><Mail size={18} /></a>
        </div>
        <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)} aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen} aria-controls="primary-navigation">
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  );
}
