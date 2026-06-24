import React, { useEffect, useRef } from 'react';
import { Calendar, Clock, ArrowRight, User } from 'lucide-react';
import './Blog.css';

function Blog() {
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

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert('Thank you for subscribing to MarTechAdda Insights!');
    e.target.reset();
  };

  const blogPosts = [
    {
      category: 'Branding',
      theme: 'design',
      title: 'Building a Memorable Visual Brand Identity',
      excerpt: 'Learn visual positioning structures, brand assets design rules, and guidelines to launch corporate guidelines.',
      author: 'Sarah Chen',
      date: 'Jun 22, 2026',
      readTime: '5 min read'
    },
    {
      category: 'Digital Marketing',
      theme: 'dev',
      title: 'Attracting High Intent Search Traffic',
      excerpt: 'Optimize SEO operations, keyword mapping structures, and meta headers to rank organically for transactional words.',
      author: 'Mike Rivera',
      date: 'Jun 19, 2026',
      readTime: '8 min read'
    },
    {
      category: 'Marketing Technology',
      theme: 'ai',
      title: 'Evaluating Marketing Automation Software',
      excerpt: 'Choose automation tooling configurations, CRM sync pipelines, and database links without overspending.',
      author: 'Priya Sharma',
      date: 'Jun 15, 2026',
      readTime: '6 min read'
    },
    {
      category: 'Business Growth',
      theme: 'cloud',
      title: 'Strategic Funnel Conversion Framework',
      desc: 'attracting better conversion metrics by auditing user touchpoints across digital entry channels.',
      excerpt: 'A comprehensive map analyzing lead acquisition loops, CTA triggers, and customer onboarding frameworks.',
      author: 'Tom Williams',
      date: 'Jun 10, 2026',
      readTime: '7 min read'
    },
    {
      category: 'Advertising',
      theme: 'security',
      title: 'Media Buying & Acquisition Channels',
      excerpt: 'Allocating paid social budgets, Google Search advertising guidelines, and tracking attribution scripts.',
      author: 'Lisa Park',
      date: 'Jun 05, 2026',
      readTime: '4 min read'
    },
    {
      category: 'Marketing Strategy',
      theme: 'analytics',
      title: 'Sustainable Growth Framework Design',
      excerpt: 'Stop launching ad-hoc ad campaigns. Build annual marketing strategy matrices to align with core KPIs.',
      author: 'David Moore',
      date: 'Jun 01, 2026',
      readTime: '6 min read'
    }
  ];

  return (
    <div className="blog-page">
      {/* Header */}
      <section className="page-header">
        <div className="container">
          <h1 className="animate-fade-in-up">MarTechAdda Insights</h1>
          <p className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Latest design articles, engineering tutorials, and technology reports from our leadership team.
          </p>
        </div>
      </section>

      <section className="blog-content">
        <div className="container">
          {/* Featured Post */}
          <div className="featured-post reveal" ref={addToRefs}>
            <div className="featured-image">
              <img src="/blog-header.png" alt="Featured Post Header Workspace" />
            </div>
            <div className="featured-text-content">
              <span className="category-badge badge-tech">Marketing Strategy</span>
              <h2>The Shift to Neutral Discovery Platforms</h2>
              <p>
                Discover why businesses are moving away from paid rankings and sponsored directory listings to embrace suitability metrics, verified credentials, and performance-based marketing matches.
              </p>
              <div className="featured-author-meta">
                <div className="author-info">
                  <User size={16} /> <span>James Mitchell</span>
                </div>
                <div className="post-date">
                  <Calendar size={16} /> <span>Jun 24, 2026</span>
                </div>
                <div className="read-duration">
                  <Clock size={16} /> <span>10 min read</span>
                </div>
              </div>
              <button className="read-more-btn">
                Read Full Article <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* Grid of posts */}
          <div className="blog-grid">
            {blogPosts.map((post, index) => (
              <article
                key={index}
                className="blog-card reveal"
                ref={addToRefs}
                style={{ transitionDelay: `${0.1 * (index % 3)}s` }}
              >
                <div className="blog-card-content">
                  <span className={`category-badge badge-${post.theme}`}>{post.category}</span>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  
                  <div className="blog-meta">
                    <span className="author-name">{post.author}</span>
                    <span className="post-time">{post.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Newsletter section */}
          <div className="newsletter-section reveal" ref={addToRefs}>
            <div className="newsletter-inner">
              <h2>Join Our Newsletter</h2>
              <p>Get monthly summaries of our latest tutorials and enterprise engineering checklists directly in your inbox.</p>
              <form className="newsletter-form" onSubmit={handleSubscribe}>
                <input type="email" placeholder="Enter your business email" required aria-label="Email address" />
                <button type="submit">Subscribe</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Blog;
