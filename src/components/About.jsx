import React from 'react';
import { Award, BookOpen, Target, GraduationCap, Heart } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="section section-tinted">
      <div className="content-width">
        <div className="section-heading"><span className="section-label">A little about me</span><h2>Focused on insight.<br /><span>Driven to build.</span></h2>
          <p>A final-year student exploring the space between thoughtful analysis and useful technology.</p></div>
        <div className="about-layout">
          <div className="about-copy">
            <h3>About me</h3>
            <p>I’m Abdul Malik B J, a final-year B.Tech student specializing in Artificial Intelligence and Data Science, with a strong interest in AI/ML and Software Development.</p>
            <p>I enjoy transforming raw data into meaningful insights and building practical technology solutions. My experience includes working with Python, SQL, Power BI, and modern web technologies to develop data-driven projects and applications.</p>
            <p>I believe in learning by building. Through academic projects and hands-on experience, I’ve developed skills in data preprocessing, visualization, analytical thinking, and application development.</p>
            <p>My goal is to begin my professional career in the technology industry, contribute to impactful projects, and grow as an AI/ML and software professional.</p>
            <div className="strength-row"><span><Target size={17} />Analytical thinking</span><span><Heart size={17} />Curiosity and continuous learning</span></div>
          </div>
          <aside className="about-aside">
            <div className="education-summary">
              <span className="summary-icon"><GraduationCap size={19} /></span>
              <div><small>EDUCATION</small><strong>B.Tech · AI &amp; Data Science</strong><span>Aalim Muhammed Salegh College of Engineering</span></div>
            </div>
            <div className="about-stat-grid">
              <div className="about-stat"><small>ACADEMIC SCORE</small><strong>8.20 <span>/ 10 CGPA</span></strong></div>
            </div>
          </aside>
        </div>
        <div className="about-bottom"><BookOpen size={18} /><span><strong>Learning by building</strong> — from data preparation and visual storytelling to full-stack applications.</span><Award size={18} /></div>
      </div>
    </section>
  );
}

