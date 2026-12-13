import React, { useMemo, useState } from 'react';
import { BookOpen, Code2, Database, Search, Sparkles } from 'lucide-react';
import { skillsData } from '../data/portfolioData';

const categories = [
  { id: 'all', label: 'All skills', icon: Sparkles },
  { id: 'programming', label: 'Programming', icon: Code2 },
  { id: 'analytics', label: 'AI & ML', icon: Database },
  { id: 'development', label: 'Development', icon: Code2 },
  { id: 'tools', label: 'Tools', icon: BookOpen },
  { id: 'devops', label: 'DevOps', icon: Code2 }
];

const skillGroups = [
  { id: 'programming', title: 'Programming', items: skillsData.programming.map(({ name }) => name) },
  { id: 'analytics', title: 'AI & ML', items: [...skillsData.mlAndData.map(({ name }) => name), 'Data Visualization'] },
  { id: 'development', title: 'Development', items: [...skillsData.databases.map(({ name }) => name), ...skillsData.frameworksAndTools.slice(0, 4).map(({ name }) => name)] },
  { id: 'tools', title: 'Tools', items: skillsData.frameworksAndTools.slice(4).map(({ name }) => name) },
  { id: 'devops', title: 'DevOps & workflows', items: skillsData.devopsAndCloud.map(({ name }) => name) }
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const visibleGroups = useMemo(() => skillGroups
    .filter((group) => activeTab === 'all' || group.id === activeTab)
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => item.toLowerCase().includes(searchQuery.trim().toLowerCase()))
    }))
    .filter((group) => group.items.length > 0), [activeTab, searchQuery]);

  return (
    <section id="skills" className="section">
      <div className="content-width">
        <div className="section-heading"><span className="section-label">Tools of the trade</span><h2>Skills &amp; <span>expertise</span></h2>
          <p>A practical toolkit for working with data, building applications, and learning new systems.</p></div>
        <div className="skills-controls">
          <div className="skill-tabs" role="tablist" aria-label="Filter skills">
            {categories.map(({ id, label, icon: Icon }) => (
              <button key={id} type="button" role="tab" aria-selected={activeTab === id}
                className={activeTab === id ? 'skill-tab is-selected' : 'skill-tab'} onClick={() => setActiveTab(id)}>
                <Icon size={15} />{label}
              </button>
            ))}
          </div>
          <label className="skill-search"><Search size={17} /><span className="visually-hidden">Search skills</span>
            <input type="search" placeholder="Find a skill" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} />
          </label>
        </div>
        <div className="skill-groups">
          {visibleGroups.length ? visibleGroups.map((group) => (
            <section className="skill-group" key={group.id} aria-label={group.title}>
              <div className="skill-group-heading"><h3>{group.title}</h3><span>{String(group.items.length).padStart(2, '0')}</span></div>
              <div className="skill-grid">{group.items.map((skill) => <div className="skill-card" key={skill}><span className="skill-dot" /><span>{skill}</span></div>)}</div>
            </section>
          )) : <p className="empty-skills">No skills match “{searchQuery}”. Try another search.</p>}
        </div>
        <div className="skills-note"><BookOpen size={18} /><p><strong>Strong foundations.</strong> Data preprocessing, visualization, analytical thinking, and application development.</p></div>
      </div>
    </section>
  );
}
