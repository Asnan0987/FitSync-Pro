// src/pages/Contact.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FireIcon,
  EnvelopeIcon, 
  PhoneIcon, 
  MapPinIcon,
  ArrowRightIcon,
  SparklesIcon,
  ClockIcon,
  CheckCircleIcon,
  UserIcon,
  ChatBubbleLeftRightIcon
} from '@heroicons/react/24/outline';

// ⬇️ IMPORT YOUR BACKGROUND IMAGE HERE ⬇️
import heroBg from '../assets/images/aboutpage.png';

const Contact = () => {
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="contact-page">
      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="navbar-container">
          <div className="navbar-brand">
            <FireIcon className="navbar-logo-icon" />
            <span className="navbar-logo-text">FitSync <span className="navbar-logo-text-red">Pro</span></span>
          </div>
          <div className="navbar-links">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/about" className="nav-link">About</Link>
            <Link to="/pricing" className="nav-link">Pricing</Link>
            <Link to="/contact" className="nav-link active">Contact</Link>
          </div>
          <div className="navbar-actions">
            <Link to="/login" className="nav-btn-login">Sign In</Link>
            <Link to="/register" className="nav-btn-register">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section 
        className="contact-hero"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="contact-hero-overlay"></div>
        <div className="contact-hero-container">
          <div className="contact-hero-content">
            <div className="contact-hero-badge animate-fadeInUp">
              <SparklesIcon className="contact-hero-badge-icon" />
              <span>Get in Touch</span>
            </div>
            <h1 className="contact-hero-title animate-fadeInUp" style={{ animationDelay: '100ms' }}>
              Contact{' '}
              <span className="contact-hero-title-gradient">Us</span>
            </h1>
            <p className="contact-hero-description animate-fadeInUp" style={{ animationDelay: '200ms' }}>
              Have questions or want to learn more about FitSync Pro? 
              We'd love to hear from you. Reach out to us and we'll get back to you as soon as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="contact-container">
          <div className="contact-grid">
            {/* Contact Form */}
            <div className="contact-form-wrapper animate-fadeInUp" style={{ animationDelay: '100ms' }}>
              <h2 className="contact-form-title">Send a Message</h2>
              <p className="contact-form-subtitle">
                Fill out the form below and we'll get back to you within 24 hours.
              </p>
              {submitted ? (
                <div className="contact-success">
                  <div className="contact-success-icon">
                    <CheckCircleIcon className="contact-success-icon-svg" />
                  </div>
                  <h3 className="contact-success-title">Message Sent!</h3>
                  <p className="contact-success-text">
                    Thank you for reaching out. We'll get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="contact-form-group">
                    <label className="contact-form-label">
                      <UserIcon className="contact-form-label-icon" />
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="contact-form-input"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="contact-form-group">
                    <label className="contact-form-label">
                      <EnvelopeIcon className="contact-form-label-icon" />
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="contact-form-input"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div className="contact-form-group">
                    <label className="contact-form-label">
                      <ChatBubbleLeftRightIcon className="contact-form-label-icon" />
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="contact-form-input"
                      placeholder="How can we help?"
                    />
                  </div>
                  <div className="contact-form-group">
                    <label className="contact-form-label">Message</label>
                    <textarea
                      name="message"
                      required
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      className="contact-form-textarea"
                      placeholder="Write your message here..."
                    />
                  </div>
                  <button type="submit" className="contact-form-btn">
                    Send Message
                    <ArrowRightIcon className="contact-form-btn-icon" />
                  </button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="contact-info-wrapper animate-fadeInUp" style={{ animationDelay: '200ms' }}>
              <h2 className="contact-info-title">Get in Touch</h2>
              <p className="contact-info-subtitle">
                We're here to help you with any questions or inquiries.
              </p>

              <div className="contact-info-items">
                <div className="contact-info-item">
                  <div className="contact-info-icon-wrapper">
                    <EnvelopeIcon className="contact-info-icon" />
                  </div>
                  <div>
                    <p className="contact-info-label">Email</p>
                    <p className="contact-info-value">support@fitsyncpro.com</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon-wrapper">
                    <PhoneIcon className="contact-info-icon" />
                  </div>
                  <div>
                    <p className="contact-info-label">Phone</p>
                    <p className="contact-info-value">+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon-wrapper">
                    <MapPinIcon className="contact-info-icon" />
                  </div>
                  <div>
                    <p className="contact-info-label">Address</p>
                    <p className="contact-info-value">123 Fitness Street, Gym City</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon-wrapper">
                    <ClockIcon className="contact-info-icon" />
                  </div>
                  <div>
                    <p className="contact-info-label">Working Hours</p>
                    <p className="contact-info-value">Mon - Sat: 9:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="contact-info-social">
                <p className="contact-info-social-text">Connect with us</p>
                <div className="contact-info-social-icons">
                  <Link to="#" className="contact-info-social-link">F</Link>
                  <Link to="#" className="contact-info-social-link">T</Link>
                  <Link to="#" className="contact-info-social-link">I</Link>
                  <Link to="#" className="contact-info-social-link">L</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="contact-cta-section">
        <div className="contact-cta-container">
          <h2 className="contact-cta-title">
            Ready to{' '}
            <span className="contact-cta-title-gradient">Transform</span>{' '}
            Your Gym?
          </h2>
          <p className="contact-cta-description">
            Start your 14-day free trial today. No credit card required.
          </p>
          <div className="contact-cta-buttons">
            <Link to="/register" className="contact-cta-btn-primary">
              Start Free Trial
              <ArrowRightIcon className="contact-cta-btn-icon" />
            </Link>
            <Link to="/pricing" className="contact-cta-btn-secondary">
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="contact-footer">
        <div className="contact-footer-container">
          <div className="contact-footer-grid">
            <div>
              <div className="contact-footer-brand">
                <FireIcon className="contact-footer-brand-icon" />
                <span className="contact-footer-brand-text">FitSync <span className="contact-footer-brand-text-red">Pro</span></span>
              </div>
              <p className="contact-footer-brand-desc">
                Complete gym management solution for modern fitness centers.
              </p>
            </div>
            <div>
              <h4 className="contact-footer-heading">Product</h4>
              <ul className="contact-footer-links">
                <li><Link to="/features" className="contact-footer-link">Features</Link></li>
                <li><Link to="/pricing" className="contact-footer-link">Pricing</Link></li>
                <li><Link to="/integrations" className="contact-footer-link">Integrations</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="contact-footer-heading">Company</h4>
              <ul className="contact-footer-links">
                <li><Link to="/about" className="contact-footer-link">About</Link></li>
                <li><Link to="/careers" className="contact-footer-link">Careers</Link></li>
                <li><Link to="/contact" className="contact-footer-link">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="contact-footer-heading">Support</h4>
              <ul className="contact-footer-links">
                <li><Link to="/help" className="contact-footer-link">Help Center</Link></li>
                <li><Link to="/privacy" className="contact-footer-link">Privacy Policy</Link></li>
                <li><Link to="/terms" className="contact-footer-link">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="contact-footer-bottom">
            <p>&copy; 2024 FitSync Pro. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style>{`
        /* ========== CONTACT PAGE STYLES ========== */
        .contact-page {
          min-height: 100vh;
          background: #000000;
          color: #ffffff;
          font-family: 'Inter', sans-serif;
          overflow-x: hidden;
        }

        /* ========== NAVBAR ========== */
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          padding: 16px 0;
          transition: all 0.3s ease;
        }

        .navbar-scrolled {
          background: rgba(0, 0, 0, 0.95);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(220, 38, 38, 0.3);
          padding: 10px 0;
        }

        .navbar-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .navbar-brand {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .navbar-logo-icon {
          width: 32px;
          height: 32px;
          color: #dc2626;
        }

        .navbar-logo-text {
          font-size: 22px;
          font-weight: 700;
          color: #ffffff;
        }

        .navbar-logo-text-red {
          color: #dc2626;
        }

        .navbar-links {
          display: flex;
          align-items: center;
          gap: 32px;
        }

        .nav-link {
          color: #d1d5db;
          text-decoration: none;
          font-size: 15px;
          font-weight: 500;
          transition: color 0.3s ease;
          position: relative;
        }

        .nav-link:hover {
          color: #dc2626;
        }

        .nav-link.active {
          color: #dc2626;
        }

        .nav-link.active::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 100%;
          height: 2px;
          background: #dc2626;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: #dc2626;
          transition: width 0.3s ease;
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .nav-btn-login {
          color: #d1d5db;
          text-decoration: none;
          font-size: 15px;
          font-weight: 500;
          padding: 8px 16px;
          transition: color 0.3s ease;
        }

        .nav-btn-login:hover {
          color: #dc2626;
        }

        .nav-btn-register {
          background: #dc2626;
          color: #ffffff;
          text-decoration: none;
          padding: 10px 24px;
          border-radius: 8px;
          font-size: 15px;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .nav-btn-register:hover {
          background: #b91c1c;
          transform: scale(1.05);
        }

        /* ========== CONTACT HERO ========== */
        .contact-hero {
          position: relative;
          min-height: 90vh;
          display: flex;
          align-items: center;
          padding: 100px 0 50px;
          background-color: #000000;
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
          background-repeat: no-repeat;
          border-bottom: 1px solid rgba(220, 38, 38, 0.15);
        }

        .contact-hero-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.65);
        }

        .contact-hero-container {
          position: relative;
          z-index: 2;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
          width: 100%;
        }

        .contact-hero-content {
          max-width: 650px;
        }

        .contact-hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(220, 38, 38, 0.15);
          border: 1px solid rgba(220, 38, 38, 0.25);
          padding: 8px 20px;
          border-radius: 50px;
          margin-bottom: 20px;
        }

        .contact-hero-badge-icon {
          width: 16px;
          height: 16px;
          color: #dc2626;
        }

        .contact-hero-badge span {
          font-size: 14px;
          color: #fca5a5;
        }

        .contact-hero-title {
          font-size: 44px;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 16px;
        }

        .contact-hero-title-gradient {
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .contact-hero-description {
          font-size: 17px;
          color: #d1d5db;
          line-height: 1.7;
          max-width: 550px;
        }

        /* ========== ANIMATIONS ========== */
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
          opacity: 0;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* ========== CONTACT SECTION ========== */
        .contact-section {
          padding: 60px 0 80px;
        }

        .contact-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
        }

        /* ===== CONTACT FORM ===== */
        .contact-form-wrapper {
          background: linear-gradient(135deg, rgba(17, 24, 39, 0.9), rgba(0, 0, 0, 0.9));
          border: 1px solid rgba(220, 38, 38, 0.15);
          border-radius: 16px;
          padding: 36px;
        }

        .contact-form-title {
          font-size: 26px;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 6px;
        }

        .contact-form-subtitle {
          font-size: 14px;
          color: #9ca3af;
          margin-bottom: 24px;
        }

        .contact-form-group {
          margin-bottom: 18px;
        }

        .contact-form-label {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          font-weight: 500;
          color: #d1d5db;
          margin-bottom: 6px;
        }

        .contact-form-label-icon {
          width: 16px;
          height: 16px;
          color: #dc2626;
        }

        .contact-form-input {
          width: 100%;
          padding: 10px 14px;
          background: rgba(0, 0, 0, 0.4);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 10px;
          color: #ffffff;
          font-size: 14px;
          transition: all 0.3s ease;
          outline: none;
        }

        .contact-form-input:focus {
          border-color: rgba(220, 38, 38, 0.4);
          box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
        }

        .contact-form-input::placeholder {
          color: #6b7280;
        }

        .contact-form-textarea {
          width: 100%;
          padding: 10px 14px;
          background: rgba(0, 0, 0, 0.4);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 10px;
          color: #ffffff;
          font-size: 14px;
          transition: all 0.3s ease;
          outline: none;
          resize: vertical;
          font-family: inherit;
        }

        .contact-form-textarea:focus {
          border-color: rgba(220, 38, 38, 0.4);
          box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
        }

        .contact-form-textarea::placeholder {
          color: #6b7280;
        }

        .contact-form-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          padding: 12px 24px;
          background: #dc2626;
          color: #ffffff;
          border: none;
          border-radius: 10px;
          font-weight: 600;
          font-size: 15px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .contact-form-btn:hover {
          background: #b91c1c;
          transform: scale(1.02);
        }

        .contact-form-btn-icon {
          width: 18px;
          height: 18px;
        }

        /* ===== SUCCESS STATE ===== */
        .contact-success {
          text-align: center;
          padding: 30px 0;
        }

        .contact-success-icon {
          width: 64px;
          height: 64px;
          background: rgba(34, 197, 94, 0.15);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 16px;
        }

        .contact-success-icon-svg {
          width: 32px;
          height: 32px;
          color: #22c55e;
        }

        .contact-success-title {
          font-size: 22px;
          font-weight: 700;
          color: #22c55e;
          margin-bottom: 6px;
        }

        .contact-success-text {
          color: #9ca3af;
          font-size: 14px;
        }

        /* ===== CONTACT INFO ===== */
        .contact-info-wrapper {
          background: linear-gradient(135deg, rgba(17, 24, 39, 0.9), rgba(0, 0, 0, 0.9));
          border: 1px solid rgba(220, 38, 38, 0.15);
          border-radius: 16px;
          padding: 36px;
        }

        .contact-info-title {
          font-size: 26px;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 6px;
        }

        .contact-info-subtitle {
          font-size: 14px;
          color: #9ca3af;
          margin-bottom: 24px;
        }

        .contact-info-items {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 24px;
        }

        .contact-info-item {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 14px 18px;
          background: rgba(0, 0, 0, 0.3);
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.05);
          transition: all 0.3s ease;
        }

        .contact-info-item:hover {
          border-color: rgba(220, 38, 38, 0.2);
          transform: translateX(4px);
        }

        .contact-info-icon-wrapper {
          width: 40px;
          height: 40px;
          background: rgba(220, 38, 38, 0.12);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .contact-info-icon {
          width: 20px;
          height: 20px;
          color: #dc2626;
        }

        .contact-info-label {
          font-size: 11px;
          font-weight: 500;
          color: #6b7280;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .contact-info-value {
          font-size: 14px;
          color: #ffffff;
          font-weight: 500;
        }

        .contact-info-social {
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          padding-top: 20px;
        }

        .contact-info-social-text {
          font-size: 13px;
          color: #9ca3af;
          margin-bottom: 10px;
        }

        .contact-info-social-icons {
          display: flex;
          gap: 10px;
        }

        .contact-info-social-link {
          width: 38px;
          height: 38px;
          background: rgba(255, 255, 255, 0.06);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #9ca3af;
          font-weight: 600;
          font-size: 14px;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .contact-info-social-link:hover {
          background: #dc2626;
          color: #ffffff;
          transform: scale(1.1);
        }

        /* ========== CONTACT CTA ========== */
        .contact-cta-section {
          padding: 60px 0;
          border-top: 1px solid rgba(220, 38, 38, 0.15);
          border-bottom: 1px solid rgba(220, 38, 38, 0.15);
          background: linear-gradient(135deg, rgba(220, 38, 38, 0.08), rgba(0, 0, 0, 0.9));
        }

        .contact-cta-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
          text-align: center;
        }

        .contact-cta-title {
          font-size: 34px;
          font-weight: 700;
          margin-bottom: 14px;
        }

        .contact-cta-title-gradient {
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .contact-cta-description {
          font-size: 17px;
          color: #9ca3af;
          max-width: 600px;
          margin: 0 auto 28px;
        }

        .contact-cta-buttons {
          display: flex;
          gap: 16px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .contact-cta-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #dc2626;
          color: #ffffff;
          padding: 12px 28px;
          border-radius: 10px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
          font-size: 15px;
        }

        .contact-cta-btn-primary:hover {
          background: #b91c1c;
          transform: scale(1.05);
        }

        .contact-cta-btn-icon {
          width: 18px;
          height: 18px;
        }

        .contact-cta-btn-secondary {
          display: inline-flex;
          align-items: center;
          padding: 12px 28px;
          border: 1px solid #4b5563;
          color: #ffffff;
          border-radius: 10px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
          font-size: 15px;
        }

        .contact-cta-btn-secondary:hover {
          background: rgba(255, 255, 255, 0.05);
        }

        /* ========== CONTACT FOOTER ========== */
        .contact-footer {
          padding: 50px 0 24px;
          border-top: 1px solid rgba(220, 38, 38, 0.1);
        }

        .contact-footer-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .contact-footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 40px;
          margin-bottom: 32px;
        }

        .contact-footer-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
        }

        .contact-footer-brand-icon {
          width: 28px;
          height: 28px;
          color: #dc2626;
        }

        .contact-footer-brand-text {
          font-size: 20px;
          font-weight: 700;
          color: #ffffff;
        }

        .contact-footer-brand-text-red {
          color: #dc2626;
        }

        .contact-footer-brand-desc {
          font-size: 14px;
          color: #9ca3af;
          max-width: 300px;
          line-height: 1.6;
        }

        .contact-footer-heading {
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 14px;
          color: #ffffff;
        }

        .contact-footer-links {
          list-style: none;
          padding: 0;
        }

        .contact-footer-links li {
          margin-bottom: 8px;
        }

        .contact-footer-link {
          color: #9ca3af;
          text-decoration: none;
          font-size: 14px;
          transition: color 0.3s ease;
        }

        .contact-footer-link:hover {
          color: #dc2626;
        }

        .contact-footer-bottom {
          border-top: 1px solid rgba(220, 38, 38, 0.1);
          padding-top: 20px;
          text-align: center;
        }

        .contact-footer-bottom p {
          font-size: 14px;
          color: #6b7280;
        }

        /* ========== RESPONSIVE ========== */
        @media (max-width: 1024px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .contact-hero-title {
            font-size: 38px;
          }
        }

        @media (max-width: 768px) {
          .navbar-links {
            display: none;
          }

          .navbar-actions .nav-btn-login {
            display: none;
          }

          .contact-hero {
            min-height: 40vh;
            padding: 80px 0 40px;
            background-attachment: scroll !important;
          }

          .contact-hero-title {
            font-size: 30px;
          }

          .contact-hero-description {
            font-size: 15px;
          }

          .contact-form-wrapper,
          .contact-info-wrapper {
            padding: 24px;
          }

          .contact-form-title,
          .contact-info-title {
            font-size: 22px;
          }

          .contact-cta-title {
            font-size: 28px;
          }

          .contact-footer-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }
        }

        @media (max-width: 480px) {
          .navbar-container {
            padding: 0 16px;
          }

          .navbar-logo-text {
            font-size: 18px;
          }

          .nav-btn-register {
            padding: 8px 16px;
            font-size: 13px;
          }

          .contact-hero-title {
            font-size: 26px;
          }

          .contact-hero-description {
            font-size: 14px;
          }

          .contact-form-wrapper,
          .contact-info-wrapper {
            padding: 18px;
          }

          .contact-form-title,
          .contact-info-title {
            font-size: 20px;
          }

          .contact-info-item {
            padding: 12px 14px;
          }

          .contact-cta-title {
            font-size: 24px;
          }

          .contact-cta-btn-primary,
          .contact-cta-btn-secondary {
            padding: 10px 20px;
            font-size: 14px;
          }
        }
      `}</style>
    </div>
  );
};

export default Contact;