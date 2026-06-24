import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Globe, Share2, Link2, Compass } from 'lucide-react';
import './Footer.css';

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Column 1: Brand */}
          <div className="footer-column footer-brand">
            <Link to="/" className="footer-logo" onClick={scrollToTop}>
              <span>M</span>arTechAdda
            </Link>
            <p className="footer-desc">
              Empowering businesses with cutting-edge digital solutions, tailored designs, and data-driven growth strategies.
            </p>
            <div className="social-links">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <Globe size={18} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Share2 size={18} />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Link2 size={18} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Compass size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-column">
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-links">
              <li>
                <Link to="/" onClick={scrollToTop}>Home</Link>
              </li>
              <li>
                <Link to="/about" onClick={scrollToTop}>About Us</Link>
              </li>
              <li>
                <Link to="/services" onClick={scrollToTop}>Our Services</Link>
              </li>
              <li>
                <Link to="/blog" onClick={scrollToTop}>Latest Blog</Link>
              </li>
              <li>
                <Link to="/resources" onClick={scrollToTop}>Resources</Link>
              </li>
              <li>
                <Link to="/contact" onClick={scrollToTop}>Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="footer-column">
            <h3 className="footer-title">Services</h3>
            <ul className="footer-links">
              <li>
                <Link to="/services" onClick={scrollToTop}>Web Development</Link>
              </li>
              <li>
                <Link to="/services" onClick={scrollToTop}>Mobile Applications</Link>
              </li>
              <li>
                <Link to="/services" onClick={scrollToTop}>Cloud Architectures</Link>
              </li>
              <li>
                <Link to="/services" onClick={scrollToTop}>AI Integrations</Link>
              </li>
              <li>
                <Link to="/services" onClick={scrollToTop}>Cybersecurity</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="footer-column">
            <h3 className="footer-title">Get in Touch</h3>
            <ul className="footer-contact">
              <li className="contact-item">
                <Mail size={16} />
                <a href="mailto:hello@martechadda.com">hello@martechadda.com</a>
              </li>
              <li className="contact-item">
                <Phone size={16} />
                <a href="tel:+15551234567">+1 (555) 123-4567</a>
              </li>
              <li className="contact-item">
                <MapPin size={16} />
                <span>San Francisco, CA 94103</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            &copy; {new Date().getFullYear()} MarTechAdda. All rights reserved.
          </p>
          <div className="footer-legal">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
