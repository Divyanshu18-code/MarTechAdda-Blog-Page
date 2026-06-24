import React, { useEffect, useRef } from 'react';
import { Target, Eye, Compass, Heart } from 'lucide-react';
import './About.css';

function About() {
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

  const values = [
    {
      icon: <Compass size={30} />,
      title: 'Neutral Discovery',
      desc: 'We map agencies based on suitability and history, not advertising budgets.',
      theme: 'blue'
    },
    {
      icon: <Target size={30} />,
      title: 'True Relevance',
      desc: 'Prioritizing exact category alignments and vertical specialization metrics.',
      theme: 'purple'
    },
    {
      icon: <Eye size={30} />,
      title: 'Transparency First',
      desc: 'Enabling businesses to access unbiased portfolios and reviews.',
      theme: 'teal'
    },
    {
      icon: <Heart size={30} />,
      title: 'Success Vetting',
      desc: 'Focusing entirely on proven campaigns and successful outcomes.',
      theme: 'blue'
    }
  ];

  return (
    <div className="about-page">
      {/* Header */}
      <section className="page-header">
        <div className="container">
          <h1 className="animate-fade-in-up">About MarTechAdda</h1>
          <p className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            A neutral expert discovery platform simplifying how businesses connect with verified marketing professionals.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="story-section">
        <div className="container">
          <div className="story-grid">
            <div className="story-text reveal" ref={addToRefs}>
              <h2>Who We Are</h2>
              <p>
                MarTechAdda is a neutral marketing discovery platform designed to simplify how businesses find and connect with marketing experts. Instead of focusing on visibility through advertising or sponsorships, the platform prioritizes relevance, specialization, and business fit.
              </p>
              <p>
                We believe finding the right marketing partner shouldn't depend on paid ranks. By compiling verified portfolios and capabilities, we enable transparent matching.
              </p>
            </div>
            <div className="story-image reveal" ref={addToRefs} style={{ transitionDelay: '0.2s' }}>
              <img src="/team.png" alt="MarTechAdda Professional Team Collage" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision cards */}
      <section className="mission-vision-section reveal" ref={addToRefs}>
        <div className="container">
          <div className="mission-vision-grid">
            <div className="mv-card">
              <div className="mv-icon"><Target size={32} /></div>
              <h3>Our Mission</h3>
              <p>To help businesses make smarter marketing hiring decisions by providing a transparent and expertise-driven discovery platform.</p>
            </div>
            
            <div className="mv-card">
              <div className="mv-icon"><Eye size={32} /></div>
              <h3>Our Vision</h3>
              <p>To become the most trusted marketing expert discovery ecosystem for businesses and professionals globally.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="values-section">
        <div className="container">
          <div className="section-header reveal" ref={addToRefs}>
            <h2>Why Discovery Matters</h2>
            <div className="accent-line"></div>
            <p>Our core framework values relevance and vetted credentials over sponsored visibility.</p>
          </div>

          <div className="values-grid">
            {values.map((val, idx) => (
              <div
                key={idx}
                className="value-card reveal"
                ref={addToRefs}
                style={{ transitionDelay: `${0.1 * idx}s` }}
              >
                <div className={`value-icon icon-${val.theme}`}>
                  {val.icon}
                </div>
                <h3>{val.title}</h3>
                <p>{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="about-stats-banner">
        <div className="container">
          <div className="about-stats-grid">
            <div className="about-stat-item">
              <span className="about-stat-num">1,200+</span>
              <span className="about-stat-lbl">Verified Experts</span>
            </div>
            <div className="about-stat-item">
              <span className="about-stat-num">5,000+</span>
              <span className="about-stat-lbl">Successful Matches</span>
            </div>
            <div className="about-stat-item">
              <span className="about-stat-num">100%</span>
              <span className="about-stat-lbl">Ad-Free Rankings</span>
            </div>
            <div className="about-stat-item">
              <span className="about-stat-num">24/7</span>
              <span className="about-stat-lbl">Credential Vetting</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
