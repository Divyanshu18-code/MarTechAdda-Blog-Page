import React, { useState, useEffect, useRef } from 'react';
import { BookOpen, Newspaper, Lightbulb, FileCheck, Download, Filter } from 'lucide-react';
import './Resources.css';

function Resources() {
  const [activeFilter, setActiveFilter] = useState('all');
  const revealRefs = useRef([]);
  revealRefs.current = [];

  const addToRefs = (el) => {
    if (el && !revealRefs.current.includes(el)) {
      revealRefs.current.push(el);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    revealRefs.current.forEach((el) => observer.observe(el));

    return () => {
      revealRefs.current.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const resourcesData = [
    {
      type: 'guide',
      title: 'Practical Branding Playbook 2026',
      desc: 'Build strong and memorable brand identities. Step-by-step framework to map brand visual cues and positions.',
      icon: <BookOpen size={24} />,
      downloads: '2.1k downloads',
      theme: 'blue'
    },
    {
      type: 'guide',
      title: 'Digital Marketing & Growth Playbook',
      desc: 'A actionable guide mapping out SEO operations, paid search budgets, and optimization parameters.',
      icon: <BookOpen size={24} />,
      downloads: '3.8k downloads',
      theme: 'blue'
    },
    {
      type: 'insights',
      title: 'Marketing Automation Trends 2026',
      desc: 'Latest trends, tools, and innovations in marketing technology. Choose the right automated messaging tools.',
      icon: <Newspaper size={24} />,
      downloads: '4.5k downloads',
      theme: 'purple'
    },
    {
      type: 'insights',
      title: 'The MarTech Stack Optimization Guide',
      desc: 'How scaling teams analyze tooling costs to eliminate duplicate database sync bills.',
      icon: <Newspaper size={24} />,
      downloads: '3.2k downloads',
      theme: 'purple'
    },
    {
      type: 'advice',
      title: 'Expert Client Acquisition Framework',
      desc: 'Actionable recommendations from experienced marketing professionals on mapping pipeline metrics.',
      icon: <Lightbulb size={24} />,
      downloads: '1.9k downloads',
      theme: 'teal'
    },
    {
      type: 'advice',
      title: 'Vetting Agency Guidelines Checklist',
      desc: 'Important interview questions and background checks to confirm before hiring a strategic marketing agency.',
      icon: <Lightbulb size={24} />,
      downloads: '2.7k downloads',
      theme: 'teal'
    },
    {
      type: 'case-study',
      title: 'SaaS Brand Visual Overhaul Study',
      desc: 'Real business success stories. How a cloud security platform boosted leads by redesigning key marketing assets.',
      icon: <FileCheck size={24} />,
      downloads: '5.1k downloads',
      theme: 'blue'
    },
    {
      type: 'case-study',
      title: 'B2B Strategy Campaign Optimization',
      desc: 'Analyzing how a manufacturing enterprise scaled organic channels to generate qualified pipeline leads.',
      icon: <FileCheck size={24} />,
      downloads: '3.4k downloads',
      theme: 'purple'
    }
  ];

  const handleDownload = (title) => {
    alert(`Starting download for: ${title}`);
  };

  const filteredResources = activeFilter === 'all' 
    ? resourcesData 
    : resourcesData.filter(r => r.type === activeFilter);

  const filters = [
    { value: 'all', label: 'All Resources' },
    { value: 'guide', label: 'Marketing Guides' },
    { value: 'insights', label: 'Industry Insights' },
    { value: 'advice', label: 'Expert Advice' },
    { value: 'case-study', label: 'Case Studies' }
  ];

  return (
    <div className="resources-page">
      {/* Header */}
      <section className="page-header">
        <div className="container">
          <h1 className="animate-fade-in-up">Platform Resources</h1>
          <p className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Actionable toolsets, structured playbooks, and case records compiling verified marketing intelligence.
          </p>
        </div>
      </section>

      {/* Grid Content */}
      <section className="resources-content">
        <div className="container">
          {/* Tabs */}
          <div className="filter-tabs reveal" ref={addToRefs}>
            <Filter size={16} className="filter-icon" />
            {filters.map((tab) => (
              <button
                key={tab.value}
                className={`filter-tab ${activeFilter === tab.value ? 'active' : ''}`}
                onClick={() => setActiveFilter(tab.value)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Cards */}
          <div className="resources-grid">
            {filteredResources.map((resource, index) => (
              <div
                key={index}
                className="resource-card reveal"
                ref={addToRefs}
              >
                <div className={`resource-icon-wrapper icon-${resource.theme}`}>
                  {resource.icon}
                </div>
                <span className="resource-type-label">{resource.type.replace('-', ' ')}</span>
                <h3>{resource.title}</h3>
                <p>{resource.desc}</p>
                <div className="resource-footer">
                  <span className="downloads-stat">
                    <Download size={14} /> {resource.downloads}
                  </span>
                  <button 
                    className="download-action-btn"
                    onClick={() => handleDownload(resource.title)}
                  >
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Resources;
