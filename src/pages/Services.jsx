import React, { useEffect, useRef } from 'react';
import { Search, Compass, Target, Megaphone, FileText, CheckCircle2, Award } from 'lucide-react';
import './Services.css';

function Services() {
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

  const servicesData = [
    {
      icon: <Search size={28} />,
      title: 'Marketing Expert Discovery',
      desc: 'Find verified marketing professionals based on your industry and business requirements.',
      features: [' Vetted Credential Verification', ' Suitability Algorithms', ' Transparent Discovery'],
      theme: 'blue'
    },
    {
      icon: <Compass size={28} />,
      title: 'Branding Solutions',
      desc: 'Connect with branding specialists who help build memorable brand identities and collateral guidelines.',
      features: [' Corporate Visual Guidelines', ' Brand Story Creation', ' Positioning Statements'],
      theme: 'purple'
    },
    {
      icon: <Target size={28} />,
      title: 'Strategic Marketing',
      desc: 'Work with experts who create growth-focused marketing strategies, mapping execution plans.',
      features: [' Market Entry Roadmaps', ' Funnel Conversion Optimization', ' Competitive Benchmarking'],
      theme: 'teal'
    },
    {
      icon: <Megaphone size={28} />,
      title: 'Advertising Expertise',
      desc: 'Discover professionals specializing in paid campaigns, media planning, and customer acquisition.',
      features: [' Paid Social & Google Ads', ' Budget Exposure Allocation', ' Performance Attribution'],
      theme: 'blue'
    },
    {
      icon: <FileText size={28} />,
      title: 'Marketing Collateral',
      desc: 'Get support for brochures, presentations, sales materials, and other physical or digital creative assets.',
      features: [' Investor Deck Designs', ' Sales Pitch Materials', ' Digital Brochure Frameworks'],
      theme: 'purple'
    },
    {
      icon: <Award size={28} />,
      title: 'Campaign Strategy',
      desc: 'Optimize customer touchpoints, launch channels, and target messaging structures for maximum ROI.',
      features: [' Multichannel Rollout Plans', ' Dynamic A/B Experiments', ' Metric Dashboard Setup'],
      theme: 'teal'
    }
  ];

  return (
    <div className="services-page">
      {/* Header */}
      <section className="page-header">
        <div className="container">
          <h1 className="animate-fade-in-up">Platform Services</h1>
          <p className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Discover specialized marketing disciplines designed to connect businesses with vetted solution experts.
          </p>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="services-grid-section">
        <div className="container">
          <div className="services-grid">
            {servicesData.map((service, index) => (
              <div
                key={index}
                className={`service-card reveal ${service.theme}-border`}
                ref={addToRefs}
                style={{ transitionDelay: `${0.1 * (index % 3)}s` }}
              >
                <div className={`service-icon icon-${service.theme}`}>
                  {service.icon}
                </div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <ul className="service-features">
                  {service.features.map((feature, i) => (
                    <li key={i} className="feature-tag">
                      <CheckCircle2 size={12} className="tag-icon" /> {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Services;
