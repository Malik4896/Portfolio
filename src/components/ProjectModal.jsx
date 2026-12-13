import React, { useEffect } from 'react';
import { X, Github, CheckCircle2 } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousBodyOverflow;
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
        <div className="modal-heading"><div><span className="section-label">{project.badge} · {project.status}</span><h2 id="project-modal-title">{project.title}</h2><p>{project.subtitle}</p></div>
          <button className="icon-button" onClick={onClose} aria-label="Close project details"><X size={20} /></button></div>
        <div className="modal-section"><h3>Project overview</h3><p>{project.overview}</p></div>
        <div className="modal-section"><h3>Technologies</h3><div className="project-tech">{project.techStack.map((tech) => <span key={tech}>{tech}</span>)}</div></div>
        <div className="modal-section"><h3>Key contributions</h3><ul className="contribution-list">{project.bulletPoints.map((point) => <li key={point}><CheckCircle2 size={17} />{point}</li>)}</ul></div>
        <div className="modal-section"><h3>Features</h3><div className="modal-feature-grid">{project.features.map((feature) => <span key={feature}>{feature}</span>)}</div></div>
        <div className="modal-actions"><a className="button button-primary" href={project.github} target="_blank" rel="noopener noreferrer"><Github size={17} />View on GitHub</a><button className="button button-secondary" onClick={onClose}>Close</button></div>
      </section>
    </div>
  );
}

