import React from 'react';
import { Award, Briefcase, Calendar, CheckCircle2, Cloud, Cpu } from 'lucide-react';
import { internshipsData, certificationsData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="section section-tinted">
      <div className="content-width">
        <div className="section-heading"><span className="section-label">Experience &amp; learning</span><h2>Putting knowledge <span>to work.</span></h2>
          <p>Hands-on experience and continued learning across data, software, and cloud technologies.</p></div>
        <div className="experience-heading"><span className="section-icon"><Briefcase size={19} /></span><div><h3>Internship experience</h3><p>Roles and practical exposure</p></div></div>
        <div className="experience-timeline">
          {internshipsData.map((item, index) => (
            <div className="experience-timeline-item" key={`${item.company}-${index}`}>
              <span className="experience-marker"><Briefcase size={16} /></span>
              <article className="experience-card">
                <div className="experience-top"><span className="experience-type">{item.type}</span>{item.period && <span className="experience-date"><Calendar size={14} />{item.period}</span>}</div>
                <h4>{item.role}</h4><p className="experience-company">{item.company}</p>
                <ul className="contribution-list">{item.points.map((point) => <li key={point}><CheckCircle2 size={16} />{point}</li>)}</ul>
                <div className="experience-skills">{item.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </article>
            </div>
          ))}
        </div>
        <div className="experience-heading credentials-heading"><span className="section-icon"><Award size={19} /></span><div><h3>Certifications</h3><p>Professional learning and credentials</p></div></div>
        <div className="certification-grid">
          {certificationsData.map((cert) => (
            <article className="certification-card" key={`${cert.issuer}-${cert.title}`}>
              <span className="certification-icon">{cert.icon === 'Cpu' ? <Cpu size={21} /> : <Cloud size={21} />}</span>
              <div><p className="certification-meta">{cert.issuer} <span>·</span> {cert.date}</p><h4>{cert.title}</h4><p className="certification-description">{cert.description}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
