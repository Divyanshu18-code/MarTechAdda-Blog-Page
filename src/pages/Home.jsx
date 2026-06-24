import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Search, HelpCircle, Layers, ShieldCheck, Star, Users } from 'lucide-react';
import './Home.css';

function Home() {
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

  const whyChooseUs = [
    {
      icon: <ShieldCheck size={28} />,
      title: 'Verified Marketing Professionals',
      desc: 'Every expert is vetted for their certifications, history, and real business results.',
      color: 'blue'
    },
    {
      icon: <Star size={28} />,
      title: 'No Paid Rankings',
      desc: 'We list experts purely based on performance, specialization, and suitability. No sponsored rankings.',
      color: 'purple'
    },
    {
      icon: <Layers size={28} />,
      title: 'Industry-Specific Expertise',
      desc: 'Find marketing partners experienced in your specific niche or target market vertical.',
      color: 'teal'
    },
    {
      icon: <Search size={28} />,
      title: 'Transparent Discovery Process',
      desc: 'Evaluate specialists using detailed portfolios, past case studies, and transparent reviews.',
      color: 'blue'
    },
    {
      icon: <Users size={28} />,
      title: 'Better Expert-Business Matching',
      desc: 'Our system analyzes goals to match you with matching providers, saving consultation hours.',
      color: 'purple'
    },
    {
      icon: <HelpCircle size={28} />,
      title: 'Marketing-Focused Platform',
      desc: 'Dedicated entirely to the marketing ecosystem. No generic freelancing clutter.',
      color: 'teal'
    }
  ];

  const steps = [
    {
      num: '01',
      title: 'Define Your Requirement',
      desc: 'Tell us your marketing goals, campaign budgets, and business needs.'
    },
    {
      num: '02',
      title: 'Get Matched',
      desc: 'Discover vetted experts best aligned with your operational requirements.'
    },
    {
      num: '03',
      title: 'Connect & Discuss',
      desc: 'Directly discuss capabilities, scope, timeline, and expectations.'
    },
    {
      num: '04',
      title: 'Hire with Confidence',
      desc: 'Choose the right marketing partner with verified credentials.'
    }
  ];

  const expertiseAreas = [
    'Branding',
    'Strategic Marketing',
    'Advertising',
    'Marketing Collateral',
    'Digital Marketing Consulting',
    'Campaign Strategy'
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="floating-circle circle-1"></div>
        <div className="floating-circle circle-2"></div>
        <div className="floating-circle circle-3"></div>

        <div className="hero-container">
          <div className="hero-content">
            <h1 className="animate-fade-in-up">
              Find & Hire Marketing <br />
              <span className="gradient-text">Experts with Confidence</span>
            </h1>
            <p className="hero-subtitle animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              MarTechAdda helps businesses connect with verified marketing professionals across branding, advertising, strategic marketing, and marketing collateral services. Discover the right expertise for your business without guesswork.
            </p>
            <div className="hero-buttons animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <Link to="/services" className="btn btn-primary">
                Find Marketing Experts <ArrowRight size={18} />
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Book a Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why MarTechAdda */}
      <section className="features-section">
        <div className="container">
          <div className="section-header reveal" ref={addToRefs}>
            <h2>Why MarTechAdda?</h2>
            <div className="accent-line"></div>
            <p>We are a neutral, expertise-driven ecosystem created to connect businesses with vetted experts.</p>
          </div>

          <div className="features-grid">
            {whyChooseUs.map((item, index) => (
              <div
                key={index}
                className="feature-card reveal"
                ref={addToRefs}
                style={{ transitionDelay: `${0.05 * (index % 3)}s` }}
              >
                <div className={`feature-icon icon-${item.color}`}>
                  {item.icon}
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="process-section">
        <div className="container">
          <div className="section-header reveal" ref={addToRefs}>
            <h2>How It Works</h2>
            <div className="accent-line"></div>
            <p>Four simple steps to match and connect with your next marketing partner.</p>
          </div>

          <div className="process-steps">
            {steps.map((step, index) => (
              <div key={index} className="process-step reveal" ref={addToRefs} style={{ transitionDelay: `${0.1 * index}s` }}>
                <div className="step-number">{step.num}</div>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Expertise Areas */}
      <section className="expertise-section reveal" ref={addToRefs}>
        <div className="container">
          <div className="section-header">
            <h2>Featured Expertise Areas</h2>
            <div className="accent-line"></div>
            <p>Discover specialized skills aligned to resolve your growth challenges.</p>
          </div>
          
          <div className="expertise-tags-grid">
            {expertiseAreas.map((area, index) => (
              <div key={index} className="expertise-tag-card">
                <CheckCircle size={18} className="tag-check" />
                <span>{area}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="home-cta reveal" ref={addToRefs}>
        <div className="cta-overlay-circles"></div>
        <div className="cta-content">
          <h2>Ready to Attract Better Business Leads?</h2>
          <p>Submit your requirements today. We will help match you with vetted marketing professionals who understand your specific industry segment.</p>
          <Link to="/contact" className="btn btn-white">
            Find Experts Now
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
