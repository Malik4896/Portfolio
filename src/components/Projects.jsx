import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, BrainCircuit, Code2, Github, Layers, Sparkles } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="section section-tinted">
      <div className="content-width">
        <div className="section-heading"><span className="section-label">Selected work</span><h2>Ideas into <span>working systems.</span></h2>
          <p>Projects that bring together data, thoughtful interfaces, and practical software engineering.</p></div>
        <div className="project-grid">
          {projectsData.map((project, index) => {
            const ProjectIcon = index === 0 ? BrainCircuit : Code2;
            return (
              <article className="project-card" key={project.id}>
                <div className={`project-visual project-visual-${index + 1}`} aria-hidden="true">
                  <div className="project-visual-top"><span className="project-window-dots"><i /><i /><i /></span><span>{project.badge}</span></div>
                  <div className="project-visual-content"><ProjectIcon size={34} strokeWidth={1.5} /><span className="project-visual-title">{project.title}</span><div className="visual-lines"><i /><i /><i /></div></div>
                  <Layers className="visual-corner-icon" size={68} strokeWidth={1} />
                </div>
                <div className="project-card-body">
                  <div className="project-title-line"><div><p className="project-subtitle">{project.subtitle}</p><h3>{project.title}</h3></div><span className="project-status">{project.status}</span></div>
                  <p className="project-description">{project.overview}</p>
                  <div className="project-tech" aria-label="Technologies used">{project.techStack.map((tech) => <span key={tech}>{tech}</span>)}</div>
                  <div className="project-card-actions">
                    <button className="project-details-link" type="button" onClick={() => setSelectedProject(project)}>Explore project <ArrowRight size={16} /></button>
                    <a className="project-source-link" href={project.github} target="_blank" rel="noopener noreferrer"><Github size={16} />Source <ArrowUpRight size={14} /></a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <div className="projects-footnote"><Sparkles size={16} /><span>Each project is an opportunity to turn a real-world problem into a useful product.</span></div>
      </div>
      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  );
}
