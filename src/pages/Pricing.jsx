// src/pages/Pricing.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FireIcon, 
  CheckIcon,
  ArrowRightIcon,
  SparklesIcon,
  ShieldCheckIcon,
  ChartBarIcon,
  UserGroupIcon,
  DevicePhoneMobileIcon
} from '@heroicons/react/24/outline';

const Pricing = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const plans = [
    {
      name: 'Basic',
      price: '$29',
      description: 'Perfect for small gyms starting out',
      features: [
        'Up to 50 Members',
        'Basic Analytics',
        'Email Support',
        '1 Trainer Account'
      ],
      delay: 0
    },
    {
      name: 'Pro',
      price: '$79',
      description: 'Best for growing gyms',
      features: [
        'Up to 200 Members',
        'Advanced Analytics',
        'Priority Support',
        '5 Trainer Accounts',
        'Diet Planning',
        'Workout Planning'
      ],
      delay: 150
    },
    {
      name: 'Enterprise',
      price: '$199',
      description: 'For large fitness centers',
      features: [
        'Unlimited Members',
        'Custom Analytics',
        '24/7 Support',
        'Unlimited Trainers',
        'Advanced Features',
        'API Access'
      ],
      delay: 300
    }
  ];

  const faqs = [
    {
      question: 'Can I switch plans later?',
      answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.'
    },
    {
      question: 'Is there a setup fee?',
      answer: 'No, there are no setup fees for any plan. You only pay the monthly subscription fee.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, JazzCash, and EasyPaisa.'
    },
    {
      question: 'Do you offer a free trial?',
      answer: 'Yes, we offer a 14-day free trial on all plans. No credit card required.'
    }
  ];

  return (
    <div className="pricing-page">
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
            <Link to="/pricing" className="nav-link active">Pricing</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
          </div>
          <div className="navbar-actions">
            <Link to="/login" className="nav-btn-login">Sign In</Link>
            <Link to="/register" className="nav-btn-register">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pricing-hero">
        <div className="pricing-hero-overlay"></div>
        <div className="pricing-hero-container">
          <div className="pricing-hero-content">
            <div className="pricing-hero-badge animate-fadeInUp">
              <SparklesIcon className="pricing-hero-badge-icon" />
              <span>Simple & Transparent Pricing</span>
            </div>
            <h1 className="pricing-hero-title animate-fadeInUp" style={{ animationDelay: '100ms' }}>
              Choose Your{' '}
              <span className="pricing-hero-title-gradient">Plan</span>
            </h1>
            <p className="pricing-hero-description animate-fadeInUp" style={{ animationDelay: '200ms' }}>
              Select the plan that works best for your gym. All plans include a 14-day free trial.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pricing-cards-section">
        <div className="pricing-cards-container">
          <div className="pricing-cards-grid">
            {plans.map((plan, index) => (
              <div 
                key={index} 
                className="pricing-card animate-fadeInUp"
                style={{ animationDelay: `${plan.delay}ms` }}
              >
                <h3 className="pricing-card-name">{plan.name}</h3>
                <p className="pricing-card-desc">{plan.description}</p>
                <div className="pricing-card-price">
                  {plan.price}
                  <span className="pricing-card-price-period">/month</span>
                </div>
                <ul className="pricing-card-features">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="pricing-card-feature">
                      <CheckIcon className="pricing-card-feature-icon" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/register"
                  className="pricing-card-btn"
                >
                  Get Started
                  <ArrowRightIcon className="pricing-card-btn-icon" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Comparison */}
      <section className="pricing-features-section">
        <div className="pricing-features-container">
          <div className="pricing-features-header">
            <h2 className="pricing-features-title">
              Everything You Need to{' '}
              <span className="pricing-features-title-gradient">Succeed</span>
            </h2>
            <p className="pricing-features-subtitle">
              All plans include essential features to help you manage your gym effectively.
            </p>
          </div>
          <div className="pricing-features-grid">
            <div className="pricing-features-card animate-fadeInUp" style={{ animationDelay: '0ms' }}>
              <div className="pricing-features-card-icon">
                <UserGroupIcon className="pricing-features-card-icon-svg" />
              </div>
              <h3 className="pricing-features-card-title">Member Management</h3>
              <p className="pricing-features-card-desc">Easily manage all your members in one place.</p>
            </div>
            <div className="pricing-features-card animate-fadeInUp" style={{ animationDelay: '100ms' }}>
              <div className="pricing-features-card-icon">
                <ChartBarIcon className="pricing-features-card-icon-svg" />
              </div>
              <h3 className="pricing-features-card-title">Analytics & Reports</h3>
              <p className="pricing-features-card-desc">Track performance with detailed analytics.</p>
            </div>
            <div className="pricing-features-card animate-fadeInUp" style={{ animationDelay: '200ms' }}>
              <div className="pricing-features-card-icon">
                <ShieldCheckIcon className="pricing-features-card-icon-svg" />
              </div>
              <h3 className="pricing-features-card-title">Secure Platform</h3>
              <p className="pricing-features-card-desc">Enterprise-grade security for your data.</p>
            </div>
            <div className="pricing-features-card animate-fadeInUp" style={{ animationDelay: '300ms' }}>
              <div className="pricing-features-card-icon">
                <DevicePhoneMobileIcon className="pricing-features-card-icon-svg" />
              </div>
              <h3 className="pricing-features-card-title">Mobile Ready</h3>
              <p className="pricing-features-card-desc">Fully responsive on all devices.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="pricing-faq-section">
        <div className="pricing-faq-container">
          <div className="pricing-faq-header">
            <h2 className="pricing-faq-title">
              Frequently Asked{' '}
              <span className="pricing-faq-title-gradient">Questions</span>
            </h2>
            <p className="pricing-faq-subtitle">
              Have questions? We've got answers.
            </p>
          </div>
          <div className="pricing-faq-grid">
            {faqs.map((faq, index) => (
              <div key={index} className="pricing-faq-item animate-fadeInUp" style={{ animationDelay: `${index * 100}ms` }}>
                <h3 className="pricing-faq-question">{faq.question}</h3>
                <p className="pricing-faq-answer">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="pricing-cta-section">
        <div className="pricing-cta-container">
          <h2 className="pricing-cta-title">
            Ready to{' '}
            <span className="pricing-cta-title-gradient">Transform</span>{' '}
            Your Gym?
          </h2>
          <p className="pricing-cta-description">
            Start your 14-day free trial today. No credit card required.
          </p>
          <div className="pricing-cta-buttons">
            <Link to="/register" className="pricing-cta-btn-primary">
              Start Free Trial
              <ArrowRightIcon className="pricing-cta-btn-icon" />
            </Link>
            <Link to="/contact" className="pricing-cta-btn-secondary">
              Contact Sales
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="pricing-footer">
        <div className="pricing-footer-container">
          <div className="pricing-footer-grid">
            <div>
              <div className="pricing-footer-brand">
                <FireIcon className="pricing-footer-brand-icon" />
                <span className="pricing-footer-brand-text">FitSync <span className="pricing-footer-brand-text-red">Pro</span></span>
              </div>
              <p className="pricing-footer-brand-desc">
                Complete gym management solution for modern fitness centers.
              </p>
            </div>
            <div>
              <h4 className="pricing-footer-heading">Product</h4>
              <ul className="pricing-footer-links">
                <li><Link to="/features" className="pricing-footer-link">Features</Link></li>
                <li><Link to="/pricing" className="pricing-footer-link">Pricing</Link></li>
                <li><Link to="/integrations" className="pricing-footer-link">Integrations</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="pricing-footer-heading">Company</h4>
              <ul className="pricing-footer-links">
                <li><Link to="/about" className="pricing-footer-link">About</Link></li>
                <li><Link to="/careers" className="pricing-footer-link">Careers</Link></li>
                <li><Link to="/contact" className="pricing-footer-link">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="pricing-footer-heading">Support</h4>
              <ul className="pricing-footer-links">
                <li><Link to="/help" className="pricing-footer-link">Help Center</Link></li>
                <li><Link to="/privacy" className="pricing-footer-link">Privacy Policy</Link></li>
                <li><Link to="/terms" className="pricing-footer-link">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="pricing-footer-bottom">
            <p>&copy; 2024 FitSync Pro. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style>{`
        /* ========== PRICING PAGE STYLES ========== */
        .pricing-page {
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

        /* ========== PRICING HERO ========== */
        .pricing-hero {
          position: relative;
          padding: 140px 0 60px;
          background: linear-gradient(135deg, #0a0a0a 0%, #1a0000 50%, #0a0a0a 100%);
          border-bottom: 1px solid rgba(220, 38, 38, 0.15);
          text-align: center;
        }

        .pricing-hero-overlay {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at center, rgba(220, 38, 38, 0.06), transparent 70%);
        }

        .pricing-hero-container {
          position: relative;
          z-index: 2;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .pricing-hero-content {
          max-width: 700px;
          margin: 0 auto;
        }

        .pricing-hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(220, 38, 38, 0.15);
          border: 1px solid rgba(220, 38, 38, 0.25);
          padding: 8px 20px;
          border-radius: 50px;
          margin-bottom: 24px;
        }

        .pricing-hero-badge-icon {
          width: 16px;
          height: 16px;
          color: #dc2626;
        }

        .pricing-hero-badge span {
          font-size: 14px;
          color: #fca5a5;
        }

        .pricing-hero-title {
          font-size: 52px;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 20px;
        }

        .pricing-hero-title-gradient {
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .pricing-hero-description {
          font-size: 19px;
          color: #d1d5db;
          line-height: 1.6;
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

        /* ========== PRICING CARDS ========== */
        .pricing-cards-section {
          padding: 60px 0 80px;
        }

        .pricing-cards-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .pricing-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .pricing-card {
          background: linear-gradient(135deg, rgba(17, 24, 39, 0.9), rgba(0, 0, 0, 0.9));
          border: 1px solid rgba(220, 38, 38, 0.15);
          border-radius: 16px;
          padding: 32px 24px;
          text-align: center;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .pricing-card::before {
          content: '';
          position: absolute;
          inset: -2px;
          border-radius: 18px;
          background: linear-gradient(135deg, transparent 40%, rgba(220, 38, 38, 0.4) 100%);
          opacity: 0;
          transition: opacity 0.4s ease;
          z-index: -1;
        }

        .pricing-card::after {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 100%;
          height: 100%;
          transform: translate(-50%, -50%);
          background: radial-gradient(circle at center, rgba(220, 38, 38, 0.05), transparent 70%);
          opacity: 0;
          transition: opacity 0.4s ease;
          pointer-events: none;
          border-radius: 16px;
        }

        .pricing-card:hover {
          transform: translateY(-8px) scale(1.02);
          border-color: rgba(220, 38, 38, 0.5);
          box-shadow: 0 20px 60px rgba(220, 38, 38, 0.2);
        }

        .pricing-card:hover::before {
          opacity: 1;
        }

        .pricing-card:hover::after {
          opacity: 1;
        }

        .pricing-card-name {
          font-size: 22px;
          font-weight: 700;
          margin-bottom: 8px;
          color: #ffffff;
          transition: color 0.3s ease;
        }

        .pricing-card:hover .pricing-card-name {
          color: #dc2626;
        }

        .pricing-card-desc {
          font-size: 14px;
          color: #9ca3af;
          margin-bottom: 16px;
        }

        .pricing-card-price {
          font-size: 44px;
          font-weight: 800;
          color: #ffffff;
          margin-bottom: 16px;
          transition: color 0.3s ease;
        }

        .pricing-card:hover .pricing-card-price {
          color: #dc2626;
        }

        .pricing-card-price-period {
          font-size: 16px;
          font-weight: 400;
          color: #9ca3af;
        }

        .pricing-card-features {
          list-style: none;
          padding: 0;
          text-align: left;
          margin-bottom: 24px;
          flex: 1;
        }

        .pricing-card-feature {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 0;
          font-size: 14px;
          color: #d1d5db;
          border-bottom: 1px solid rgba(255, 255, 255, 0.03);
          transition: all 0.3s ease;
        }

        .pricing-card-feature:last-child {
          border-bottom: none;
        }

        .pricing-card:hover .pricing-card-feature {
          color: #ffffff;
        }

        .pricing-card-feature-icon {
          width: 18px;
          height: 18px;
          color: #dc2626;
          flex-shrink: 0;
        }

        .pricing-card-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 14px 24px;
          border-radius: 10px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
          background: rgba(31, 41, 55, 0.8);
          color: #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .pricing-card-btn::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(45deg, transparent 40%, rgba(255, 255, 255, 0.1) 50%, transparent 60%);
          transform: translateX(-100%) rotate(45deg);
          transition: transform 0.6s ease;
        }

        .pricing-card-btn:hover::before {
          transform: translateX(100%) rotate(45deg);
        }

        .pricing-card-btn:hover {
          background: #dc2626;
          color: #ffffff;
          transform: translateY(-3px) scale(1.05);
          border-color: #dc2626;
          box-shadow: 0 8px 40px rgba(220, 38, 38, 0.3);
        }

        .pricing-card-btn-icon {
          width: 18px;
          height: 18px;
        }

        /* ========== FEATURES COMPARISON ========== */
        .pricing-features-section {
          padding: 80px 0;
          background: linear-gradient(180deg, rgba(220, 38, 38, 0.03), #000000);
          border-top: 1px solid rgba(220, 38, 38, 0.08);
        }

        .pricing-features-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .pricing-features-header {
          text-align: center;
          margin-bottom: 50px;
        }

        .pricing-features-title {
          font-size: 36px;
          font-weight: 700;
          margin-bottom: 12px;
        }

        .pricing-features-title-gradient {
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .pricing-features-subtitle {
          font-size: 17px;
          color: #9ca3af;
        }

        .pricing-features-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        .pricing-features-card {
          background: linear-gradient(135deg, rgba(17, 24, 39, 0.6), rgba(0, 0, 0, 0.6));
          border: 1px solid rgba(220, 38, 38, 0.1);
          border-radius: 12px;
          padding: 24px;
          text-align: center;
          transition: all 0.3s ease;
        }

        .pricing-features-card:hover {
          transform: translateY(-4px);
          border-color: rgba(220, 38, 38, 0.3);
          box-shadow: 0 10px 30px rgba(220, 38, 38, 0.08);
        }

        .pricing-features-card-icon {
          width: 48px;
          height: 48px;
          background: rgba(220, 38, 38, 0.12);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 12px;
        }

        .pricing-features-card-icon-svg {
          width: 24px;
          height: 24px;
          color: #dc2626;
        }

        .pricing-features-card-title {
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 4px;
        }

        .pricing-features-card-desc {
          font-size: 13px;
          color: #9ca3af;
        }

        /* ========== FAQ ========== */
        .pricing-faq-section {
          padding: 80px 0;
        }

        .pricing-faq-container {
          max-width: 900px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .pricing-faq-header {
          text-align: center;
          margin-bottom: 50px;
        }

        .pricing-faq-title {
          font-size: 36px;
          font-weight: 700;
          margin-bottom: 12px;
        }

        .pricing-faq-title-gradient {
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .pricing-faq-subtitle {
          font-size: 17px;
          color: #9ca3af;
        }

        .pricing-faq-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .pricing-faq-item {
          background: linear-gradient(135deg, rgba(17, 24, 39, 0.6), rgba(0, 0, 0, 0.6));
          border: 1px solid rgba(220, 38, 38, 0.08);
          border-radius: 12px;
          padding: 20px 24px;
          transition: all 0.3s ease;
        }

        .pricing-faq-item:hover {
          border-color: rgba(220, 38, 38, 0.2);
          transform: translateY(-2px);
        }

        .pricing-faq-question {
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 8px;
          color: #ffffff;
        }

        .pricing-faq-answer {
          font-size: 14px;
          color: #9ca3af;
          line-height: 1.6;
        }

        /* ========== CTA SECTION ========== */
        .pricing-cta-section {
          padding: 80px 0;
          border-top: 1px solid rgba(220, 38, 38, 0.15);
          border-bottom: 1px solid rgba(220, 38, 38, 0.15);
          background: linear-gradient(135deg, rgba(220, 38, 38, 0.08), rgba(0, 0, 0, 0.9));
        }

        .pricing-cta-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
          text-align: center;
        }

        .pricing-cta-title {
          font-size: 40px;
          font-weight: 700;
          margin-bottom: 16px;
        }

        .pricing-cta-title-gradient {
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .pricing-cta-description {
          font-size: 18px;
          color: #9ca3af;
          max-width: 600px;
          margin: 0 auto 32px;
        }

        .pricing-cta-buttons {
          display: flex;
          gap: 16px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .pricing-cta-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #dc2626;
          color: #ffffff;
          padding: 14px 32px;
          border-radius: 10px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .pricing-cta-btn-primary:hover {
          background: #b91c1c;
          transform: scale(1.05);
        }

        .pricing-cta-btn-icon {
          width: 20px;
          height: 20px;
        }

        .pricing-cta-btn-secondary {
          display: inline-flex;
          align-items: center;
          padding: 14px 32px;
          border: 1px solid #4b5563;
          color: #ffffff;
          border-radius: 10px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .pricing-cta-btn-secondary:hover {
          background: rgba(255, 255, 255, 0.05);
        }

        /* ========== FOOTER ========== */
        .pricing-footer {
          padding: 60px 0 24px;
          border-top: 1px solid rgba(220, 38, 38, 0.1);
        }

        .pricing-footer-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .pricing-footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 40px;
          margin-bottom: 40px;
        }

        .pricing-footer-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
        }

        .pricing-footer-brand-icon {
          width: 28px;
          height: 28px;
          color: #dc2626;
        }

        .pricing-footer-brand-text {
          font-size: 20px;
          font-weight: 700;
          color: #ffffff;
        }

        .pricing-footer-brand-text-red {
          color: #dc2626;
        }

        .pricing-footer-brand-desc {
          font-size: 14px;
          color: #9ca3af;
          max-width: 300px;
          line-height: 1.6;
        }

        .pricing-footer-heading {
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 16px;
          color: #ffffff;
        }

        .pricing-footer-links {
          list-style: none;
          padding: 0;
        }

        .pricing-footer-links li {
          margin-bottom: 8px;
        }

        .pricing-footer-link {
          color: #9ca3af;
          text-decoration: none;
          font-size: 14px;
          transition: color 0.3s ease;
        }

        .pricing-footer-link:hover {
          color: #dc2626;
        }

        .pricing-footer-bottom {
          border-top: 1px solid rgba(220, 38, 38, 0.1);
          padding-top: 24px;
          text-align: center;
        }

        .pricing-footer-bottom p {
          font-size: 14px;
          color: #6b7280;
        }

        /* ========== RESPONSIVE ========== */
        @media (max-width: 1024px) {
          .pricing-cards-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .pricing-features-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .pricing-footer-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .pricing-hero-title {
            font-size: 44px;
          }
        }

        @media (max-width: 768px) {
          .navbar-links {
            display: none;
          }

          .navbar-actions .nav-btn-login {
            display: none;
          }

          .pricing-hero-title {
            font-size: 32px;
          }

          .pricing-hero-description {
            font-size: 17px;
          }

          .pricing-cards-grid {
            grid-template-columns: 1fr;
            max-width: 420px;
            margin: 0 auto;
          }

          .pricing-features-grid {
            grid-template-columns: 1fr;
            max-width: 400px;
            margin: 0 auto;
          }

          .pricing-faq-grid {
            grid-template-columns: 1fr;
            max-width: 500px;
            margin: 0 auto;
          }

          .pricing-footer-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }

          .pricing-cta-title {
            font-size: 32px;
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

          .pricing-hero-title {
            font-size: 28px;
          }

          .pricing-hero-badge span {
            font-size: 12px;
          }

          .pricing-card-price {
            font-size: 36px;
          }

          .pricing-features-title,
          .pricing-faq-title,
          .pricing-cta-title {
            font-size: 28px;
          }
        }
      `}</style>
    </div>
  );
};

export default Pricing;