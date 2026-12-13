import React from 'react';
import { Award, BookOpen, GraduationCap } from 'lucide-react';
import { educationData } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="content-width">
        <div className="section-heading"><span className="section-label">Academic background</span><h2>Education &amp; <span>foundations.</span></h2>
          <p>Learning, practice, and a strong base in technology and data science.</p></div>
        <div className="timeline">
          {educationData.map((item, index) => (
            <article className="timeline-item" key={`${item.degree}-${index}`}>
              <span className="timeline-marker"><GraduationCap size={17} /></span>
              <div className="timeline-card">
                <div className="timeline-card-top"><span className="timeline-date">{item.duration}</span><span className="timeline-score"><Award size={15} />{item.score}</span></div>
                <h3>{item.degree}</h3><p className="timeline-institution">{item.institution}</p><p className="timeline-affiliation">{item.affiliation}</p>
                <ul className="education-highlights">{item.highlights.map((highlight) => <li key={highlight}><BookOpen size={15} />{highlight}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
