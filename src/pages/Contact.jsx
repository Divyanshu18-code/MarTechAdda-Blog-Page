import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Calendar, ClipboardList, UserCheck } from 'lucide-react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    requirement: ''
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}. Your marketing requirement has been submitted. Our consultants will get back to you shortly!`);
    setFormData({
      name: '',
      company: '',
      email: '',
      phone: '',
      requirement: ''
    });
  };

  return (
    <div className="contact-page">
      {/* Header */}
      <section className="page-header">
        <div className="container">
          <h1 className="animate-fade-in-up">Contact Us</h1>
          <p className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Need help finding the right marketing expert? Connect with our team to match your needs.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="contact-content">
        <div className="container">
          <div className="contact-grid">
            
            {/* Info and Actions column */}
            <div className="contact-info-col">
              <h2>Get In Touch</h2>
              <p className="info-intro">
                Choose the best path to connect with vetted professionals or publish your requirements on our neutral directory platform.
              </p>

              <div className="action-cards">
                <div className="action-card">
                  <div className="action-icon"><Calendar size={24} /></div>
                  <div className="action-text">
                    <h3>Schedule a Consultation</h3>
                    <p>Book a direct 15-minute alignment call with a matchmaking consultant.</p>
                  </div>
                </div>

                <div className="action-card">
                  <div className="action-icon"><ClipboardList size={24} /></div>
                  <div className="action-text">
                    <h3>Submit Your Requirement</h3>
                    <p>Describe your campaign targets to receive matching proposals directly.</p>
                  </div>
                </div>

                <div className="action-card">
                  <div className="action-icon"><UserCheck size={24} /></div>
                  <div className="action-text">
                    <h3>Join as a Marketing Expert</h3>
                    <p>Pass our vetting filters to be listed on MarTechAdda discovery ranks.</p>
                  </div>
                </div>
              </div>

              <div className="direct-contact">
                <div className="contact-detail">
                  <Mail size={18} />
                  <span>support@martechadda.com</span>
                </div>
                <div className="contact-detail">
                  <Phone size={18} />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="contact-detail">
                  <MapPin size={18} />
                  <span>San Francisco, CA 94103</span>
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div className="contact-form-col">
              <div className="form-card">
                <h3>Submit Your Details</h3>
                <p>Fill out the discovery form below, and we will cross-reference matching experts.</p>
                
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      value={formData.name} 
                      onChange={handleChange} 
                      placeholder="Your full name" 
                      required 
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="company">Company</label>
                    <input 
                      type="text" 
                      id="company" 
                      name="company" 
                      value={formData.company} 
                      onChange={handleChange} 
                      placeholder="Your business name" 
                      required 
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      value={formData.email} 
                      onChange={handleChange} 
                      placeholder="business@company.com" 
                      required 
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      name="phone" 
                      value={formData.phone} 
                      onChange={handleChange} 
                      placeholder="+1 (555) 000-0000" 
                      required 
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="requirement">Marketing Requirement</label>
                    <textarea 
                      id="requirement" 
                      name="requirement" 
                      rows="4" 
                      value={formData.requirement} 
                      onChange={handleChange} 
                      placeholder="Describe your marketing goals, timeline, and the expertise areas needed..." 
                      required 
                    />
                  </div>

                  <button type="submit" className="submit-form-btn">
                    Submit Marketing Requirement
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
