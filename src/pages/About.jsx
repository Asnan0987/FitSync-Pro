// src/pages/About.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FireIcon,
  UserGroupIcon, 
  ChartBarIcon, 
  CalendarIcon,
  ShieldCheckIcon,
  DevicePhoneMobileIcon,
  CheckCircleIcon,
  TrophyIcon,
  StarIcon,
  ArrowRightIcon,
  UserCircleIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarSolidIcon } from '@heroicons/react/24/solid';

// ⬇️ IMPORT YOUR LOCAL IMAGES HERE ⬇️
import heroBg from '../assets/images/aboutpage.png';
// ⬇️ IMPORT MISSION SECTION IMAGE ⬇️
import missionImage from '../assets/images/mission-image.png';

const About = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const stats = [
    { number: '500+', label: 'Gyms Using FitSync' },
    { number: '10K+', label: 'Happy Members' },
    { number: '98%', label: 'Satisfaction Rate' },
    { number: '24/7', label: 'Support Available' }
  ];

  const teamMembers = [
    { name: 'Ali Ahmed', role: 'CEO & Founder', bio: '10+ years in fitness industry' },
    { name: 'Sara Khan', role: 'Lead Developer', bio: 'Full-stack expert' },
    { name: 'Usman Malik', role: 'Product Manager', bio: 'Fitness enthusiast' },
    { name: 'Fatima Noor', role: 'UI/UX Designer', bio: 'Passionate about design' }
  ];

  const features = [
    {
      icon: UserGroupIcon,
      title: 'Member Management',
      description: 'Easily manage members, trainers, and staff all in one powerful platform.'
    },
    {
      icon: ChartBarIcon,
      title: 'Progress Tracking',
      description: 'Track member progress with detailed analytics and visual reports.'
    },
    {
      icon: CalendarIcon,
      title: 'Smart Scheduling',
      description: 'Schedule workouts, diet plans, and trainer sessions effortlessly.'
    },
    {
      icon: ShieldCheckIcon,
      title: 'Secure Platform',
      description: 'Enterprise-grade security with role-based access control.'
    },
    {
      icon: DevicePhoneMobileIcon,
      title: 'Mobile Ready',
      description: 'Full responsive design that works on all devices.'
    },
    {
      icon: TrophyIcon,
      title: 'Achievement System',
      description: 'Keep members motivated with badges and progress tracking.'
    }
  ];

  return (
    <div className="about-page">
      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="navbar-container">
          <div className="navbar-brand">
            <FireIcon className="navbar-logo-icon" />
            <span className="navbar-logo-text">FitSync <span className="navbar-logo-text-red">Pro</span></span>
          </div>
          <div className="navbar-links">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/about" className="nav-link active">About</Link>
            <Link to="/pricing" className="nav-link">Pricing</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
          </div>
          <div className="navbar-actions">
            <Link to="/login" className="nav-btn-login">Sign In</Link>
            <Link to="/register" className="nav-btn-register">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section 
        className="about-hero"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="about-hero-overlay"></div>
        <div className="about-hero-container">
          <div className="about-hero-content">
            <h1 className="about-hero-title animate-fadeInUp">
              About{' '}
              <span className="about-hero-title-gradient">FitSync Pro</span>
            </h1>
            <p className="about-hero-description animate-fadeInUp" style={{ animationDelay: '200ms' }}>
              We're on a mission to transform gym management and help fitness professionals 
              deliver exceptional experiences to their members.
            </p>
            <div className="about-hero-buttons animate-fadeInUp" style={{ animationDelay: '400ms' }}>
              <Link to="/contact" className="about-hero-btn-primary">
                Get in Touch
                <ArrowRightIcon className="about-hero-btn-icon" />
              </Link>
              <Link to="/pricing" className="about-hero-btn-secondary">
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="about-stats-section">
        <div className="about-stats-container">
          {stats.map((stat, index) => (
            <div key={index} className="about-stat-item animate-fadeInUp" style={{ animationDelay: `${index * 100}ms` }}>
              <p className="about-stat-number">{stat.number}</p>
              <p className="about-stat-label">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission Section - WITH FIXED IMAGE OVERLAY */}
      <section className="about-mission-section">
        <div className="about-mission-container">
          <div className="about-mission-grid">
            {/* Left Side - Content */}
            <div className="about-mission-content animate-slideInLeft">
              <h2 className="about-mission-title">
                Our <span className="about-mission-title-gradient">Mission</span>
              </h2>
              <p className="about-mission-text">
                To empower gym owners and fitness enthusiasts with powerful tools for managing memberships, 
                tracking progress, and achieving fitness goals.
              </p>
              <p className="about-mission-text">
                We believe that technology should make fitness management easier, not harder. 
                That's why we've built a platform that combines simplicity with powerful features.
              </p>
              <div className="about-mission-points">
                <div className="about-mission-point">
                  <CheckCircleIcon className="about-mission-point-icon" />
                  <span>Simplify gym operations</span>
                </div>
                <div className="about-mission-point">
                  <CheckCircleIcon className="about-mission-point-icon" />
                  <span>Enhance member experience</span>
                </div>
                <div className="about-mission-point">
                  <CheckCircleIcon className="about-mission-point-icon" />
                  <span>Drive business growth</span>
                </div>
              </div>
            </div>

            {/* Right Side - Image with Fixed Overlay */}
            <div className="about-mission-image animate-slideInRight">
              <div className="about-mission-image-wrapper">
                <img 
                  src={missionImage} 
                  alt="FitSync Pro Mission" 
                  className="about-mission-img"
                />
                <div className="about-mission-image-overlay">
                  <div className="about-mission-image-content">
                    <div className="about-mission-image-icon-wrapper">
                      <FireIcon className="about-mission-image-icon" />
                    </div>
                    <h3 className="about-mission-image-title">Built for Success</h3>
                    <p className="about-mission-image-text">
                      Designed by fitness professionals who understand the challenges of running a modern gym.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="about-features-section">
        <div className="about-features-container">
          <div className="about-features-header">
            <h2 className="about-features-title">
              Why Choose{' '}
              <span className="about-features-title-gradient">FitSync Pro</span>
            </h2>
            <p className="about-features-subtitle">
              Everything you need to run your gym efficiently and help your members achieve their fitness goals.
            </p>
          </div>
          <div className="about-features-grid">
            {features.map((feature, index) => (
              <div key={index} className="about-feature-card animate-fadeInUp" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="about-feature-icon-wrapper">
                  <feature.icon className="about-feature-icon" />
                </div>
                <h3 className="about-feature-title">{feature.title}</h3>
                <p className="about-feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="about-team-section">
        <div className="about-team-container">
          <div className="about-team-header">
            <h2 className="about-team-title">
              Meet Our{' '}
              <span className="about-team-title-gradient">Team</span>
            </h2>
            <p className="about-team-subtitle">
              Passionate professionals dedicated to making fitness management better.
            </p>
          </div>
          <div className="about-team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="about-team-card animate-fadeInUp" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="about-team-avatar">
                  <UserCircleIcon className="about-team-avatar-icon" />
                </div>
                <h3 className="about-team-name">{member.name}</h3>
                <p className="about-team-role">{member.role}</p>
                <p className="about-team-bio">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta-section">
        <div className="about-cta-container">
          <h2 className="about-cta-title">
            Ready to{' '}
            <span className="about-cta-title-gradient">Transform</span>{' '}
            Your Gym?
          </h2>
          <p className="about-cta-description">
            Join thousands of gym owners who trust FitSync Pro to manage their operations and grow their business.
          </p>
          <div className="about-cta-buttons">
            <Link to="/register" className="about-cta-btn-primary">
              Start Free Trial
              <ArrowRightIcon className="about-cta-btn-icon" />
            </Link>
            <Link to="/contact" className="about-cta-btn-secondary">
              Contact Sales
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="about-footer">
        <div className="about-footer-container">
          <div className="about-footer-grid">
            <div>
              <div className="about-footer-brand">
                <FireIcon className="about-footer-brand-icon" />
                <span className="about-footer-brand-text">FitSync <span className="about-footer-brand-text-red">Pro</span></span>
              </div>
              <p className="about-footer-brand-desc">
                Complete gym management solution for modern fitness centers.
              </p>
            </div>
            <div>
              <h4 className="about-footer-heading">Product</h4>
              <ul className="about-footer-links">
                <li><Link to="/features" className="about-footer-link">Features</Link></li>
                <li><Link to="/pricing" className="about-footer-link">Pricing</Link></li>
                <li><Link to="/integrations" className="about-footer-link">Integrations</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="about-footer-heading">Company</h4>
              <ul className="about-footer-links">
                <li><Link to="/about" className="about-footer-link">About</Link></li>
                <li><Link to="/careers" className="about-footer-link">Careers</Link></li>
                <li><Link to="/contact" className="about-footer-link">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="about-footer-heading">Support</h4>
              <ul className="about-footer-links">
                <li><Link to="/help" className="about-footer-link">Help Center</Link></li>
                <li><Link to="/privacy" className="about-footer-link">Privacy Policy</Link></li>
                <li><Link to="/terms" className="about-footer-link">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="about-footer-bottom">
            <p>&copy; 2024 FitSync Pro. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style>{`
        /* ========== ABOUT PAGE STYLES ========== */
        .about-page {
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

        /* ========== ABOUT HERO ========== */
        .about-hero {
          position: relative;
          min-height: 100vh;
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

        .about-hero-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.65);
        }

        .about-hero-container {
          position: relative;
          z-index: 2;
          max-width: 1200px;
          margin: 100px auto 50px;
          padding: 0 24px;
          width: 100%;
        }

        .about-hero-content {
          max-width: 650px;
        }

        .about-hero-title {
          font-family: 'roboto', sans-serif;
          font-size: 38px;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 16px;
        }

        .about-hero-title-gradient {
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .about-hero-description {
          font-size: 17px;
          color: #d1d5db;
          line-height: 1.7;
          margin-bottom: 24px;
          max-width: 550px;
        }

        .about-hero-buttons {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }

        .about-hero-btn-primary {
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

        .about-hero-btn-primary:hover {
          background: #b91c1c;
          transform: scale(1.05);
        }

        .about-hero-btn-icon {
          width: 18px;
          height: 18px;
        }

        .about-hero-btn-secondary {
          display: inline-flex;
          align-items: center;
          padding: 12px 28px;
          border: 1px solid rgba(255, 255, 255, 0.3);
          color: #ffffff;
          border-radius: 10px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
          font-size: 15px;
        }

        .about-hero-btn-secondary:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: rgba(255, 255, 255, 0.5);
        }

        /* ========== ANIMATIONS ========== */
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-slideInLeft {
          animation: slideInLeft 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-slideInRight {
          animation: slideInRight 0.8s ease-out forwards;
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

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-60px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(60px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        /* ========== ABOUT STATS ========== */
        .about-stats-section {
          padding: 50px 0;
          border-bottom: 1px solid rgba(220, 38, 38, 0.1);
          background: linear-gradient(180deg, #000000, rgba(220, 38, 38, 0.03));
        }

        .about-stats-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 32px;
        }

        .about-stat-item {
          text-align: center;
        }

        .about-stat-number {
          font-size: 38px;
          font-weight: 800;
          color: #dc2626;
        }

        .about-stat-label {
          font-size: 14px;
          color: #9ca3af;
          margin-top: 4px;
        }

        /* ========== ABOUT MISSION - WITH FIXED IMAGE OVERLAY ========== */
        .about-mission-section {
          padding: 70px 0;
        }

        .about-mission-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .about-mission-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 50px;
          align-items: center;
        }

        .about-mission-content {
          display: flex;
          flex-direction: column;
        }

        .about-mission-title {
          font-size: 34px;
          font-weight: 700;
          margin-bottom: 16px;
        }

        .about-mission-title-gradient {
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .about-mission-text {
          font-size: 16px;
          color: #d1d5db;
          line-height: 1.7;
          margin-bottom: 14px;
        }

        .about-mission-points {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-top: 8px;
        }

        .about-mission-point {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #e5e7eb;
          font-size: 15px;
        }

        .about-mission-point-icon {
          width: 20px;
          height: 20px;
          color: #dc2626;
          flex-shrink: 0;
        }

        /* ✅ FIXED IMAGE OVERLAY - More Professional */
        .about-mission-image {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .about-mission-image-wrapper {
          position: relative;
          width: 100%;
          max-width: 500px;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid rgba(220, 38, 38, 0.2);
          transition: all 0.4s ease;
          aspect-ratio: 4/3;
        }

        .about-mission-image-wrapper:hover {
          transform: translateY(-6px) scale(1.01);
          border-color: rgba(220, 38, 38, 0.5);
          box-shadow: 0 20px 60px rgba(220, 38, 38, 0.15);
        }

        .about-mission-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .about-mission-image-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 30px;
          background: linear-gradient(transparent, rgba(0, 0, 0, 0.85) 40%, rgba(0, 0, 0, 0.9));
          display: flex;
          align-items: flex-end;
          transition: all 0.4s ease;
          min-height: 50%;
        }

        .about-mission-image-wrapper:hover .about-mission-image-overlay {
          background: linear-gradient(transparent, rgba(0, 0, 0, 0.75) 30%, rgba(0, 0, 0, 0.85));
          min-height: 55%;
        }

        .about-mission-image-content {
          text-align: left;
          color: #ffffff;
          width: 100%;
        }

        .about-mission-image-icon-wrapper {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: rgba(220, 38, 38, 0.25);
          border: 1px solid rgba(220, 38, 38, 0.3);
          border-radius: 10px;
          padding: 8px 12px;
          margin-bottom: 10px;
        }

        .about-mission-image-icon {
          width: 22px;
          height: 22px;
          color: #dc2626;
        }

        .about-mission-image-title {
          font-size: 20px;
          font-weight: 700;
          margin-bottom: 6px;
          color: #ffffff;
          letter-spacing: 0.5px;
        }

        .about-mission-image-text {
          font-size: 14px;
          color: #d1d5db;
          line-height: 1.6;
          max-width: 90%;
        }

        /* ========== ABOUT FEATURES ========== */
        .about-features-section {
          padding: 70px 0;
          background: linear-gradient(180deg, rgba(220, 38, 38, 0.03), #000000);
        }

        .about-features-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .about-features-header {
          text-align: center;
          margin-bottom: 50px;
        }

        .about-features-title {
          font-size: 34px;
          font-weight: 700;
          margin-bottom: 12px;
        }

        .about-features-title-gradient {
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .about-features-subtitle {
          font-size: 17px;
          color: #9ca3af;
          max-width: 600px;
          margin: 0 auto;
        }

        .about-features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .about-feature-card {
          background: linear-gradient(135deg, rgba(17, 24, 39, 0.9), rgba(0, 0, 0, 0.9));
          border: 1px solid rgba(220, 38, 38, 0.15);
          border-radius: 16px;
          padding: 22px;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          cursor: pointer;
          position: relative;
          overflow: hidden;
        }

        .about-feature-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(circle at center, rgba(220, 38, 38, 0.1), transparent 70%);
          opacity: 0;
          transition: opacity 0.4s ease;
          border-radius: 16px;
        }

        .about-feature-card:hover::before {
          opacity: 1;
        }

        .about-feature-card:hover {
          transform: translateY(-6px);
          border-color: rgba(220, 38, 38, 0.5);
          box-shadow: 0 20px 60px rgba(220, 38, 38, 0.12);
        }

        .about-feature-icon-wrapper {
          width: 44px;
          height: 44px;
          background: rgba(220, 38, 38, 0.15);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 14px;
          transition: all 0.4s ease;
        }

        .about-feature-card:hover .about-feature-icon-wrapper {
          background: rgba(220, 38, 38, 0.3);
          transform: scale(1.1);
        }

        .about-feature-icon {
          width: 22px;
          height: 22px;
          color: #dc2626;
        }

        .about-feature-title {
          font-size: 17px;
          font-weight: 600;
          margin-bottom: 6px;
          transition: color 0.3s ease;
        }

        .about-feature-card:hover .about-feature-title {
          color: #dc2626;
        }

        .about-feature-description {
          font-size: 14px;
          color: #9ca3af;
          line-height: 1.6;
        }

        /* ========== ABOUT TEAM ========== */
        .about-team-section {
          padding: 70px 0;
        }

        .about-team-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .about-team-header {
          text-align: center;
          margin-bottom: 50px;
        }

        .about-team-title {
          font-size: 34px;
          font-weight: 700;
          margin-bottom: 12px;
        }

        .about-team-title-gradient {
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .about-team-subtitle {
          font-size: 17px;
          color: #9ca3af;
          max-width: 600px;
          margin: 0 auto;
        }

        .about-team-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        .about-team-card {
          background: linear-gradient(135deg, rgba(17, 24, 39, 0.9), rgba(0, 0, 0, 0.9));
          border: 1px solid rgba(220, 38, 38, 0.15);
          border-radius: 16px;
          padding: 22px;
          text-align: center;
          transition: all 0.3s ease;
        }

        .about-team-card:hover {
          transform: translateY(-6px);
          border-color: rgba(220, 38, 38, 0.4);
          box-shadow: 0 10px 30px rgba(220, 38, 38, 0.1);
        }

        .about-team-avatar {
          width: 64px;
          height: 64px;
          background: rgba(220, 38, 38, 0.15);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 14px;
        }

        .about-team-avatar-icon {
          width: 36px;
          height: 36px;
          color: #dc2626;
        }

        .about-team-name {
          font-size: 17px;
          font-weight: 600;
          margin-bottom: 4px;
        }

        .about-team-role {
          font-size: 13px;
          color: #dc2626;
          margin-bottom: 6px;
        }

        .about-team-bio {
          font-size: 13px;
          color: #9ca3af;
          line-height: 1.5;
        }

        /* ========== ABOUT CTA ========== */
        .about-cta-section {
          padding: 70px 0;
          border-top: 1px solid rgba(220, 38, 38, 0.15);
          border-bottom: 1px solid rgba(220, 38, 38, 0.15);
          background: linear-gradient(135deg, rgba(220, 38, 38, 0.08), rgba(0, 0, 0, 0.9));
        }

        .about-cta-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
          text-align: center;
        }

        .about-cta-title {
          font-size: 34px;
          font-weight: 700;
          margin-bottom: 14px;
        }

        .about-cta-title-gradient {
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .about-cta-description {
          font-size: 17px;
          color: #9ca3af;
          max-width: 600px;
          margin: 0 auto 28px;
        }

        .about-cta-buttons {
          display: flex;
          gap: 16px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .about-cta-btn-primary {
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

        .about-cta-btn-primary:hover {
          background: #b91c1c;
          transform: scale(1.05);
        }

        .about-cta-btn-icon {
          width: 18px;
          height: 18px;
        }

        .about-cta-btn-secondary {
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

        .about-cta-btn-secondary:hover {
          background: rgba(255, 255, 255, 0.05);
        }

        /* ========== ABOUT FOOTER ========== */
        .about-footer {
          padding: 50px 0 24px;
          border-top: 1px solid rgba(220, 38, 38, 0.1);
        }

        .about-footer-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .about-footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 40px;
          margin-bottom: 32px;
        }

        .about-footer-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
        }

        .about-footer-brand-icon {
          width: 28px;
          height: 28px;
          color: #dc2626;
        }

        .about-footer-brand-text {
          font-size: 20px;
          font-weight: 700;
          color: #ffffff;
        }

        .about-footer-brand-text-red {
          color: #dc2626;
        }

        .about-footer-brand-desc {
          font-size: 14px;
          color: #9ca3af;
          max-width: 300px;
          line-height: 1.6;
        }

        .about-footer-heading {
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 14px;
          color: #ffffff;
        }

        .about-footer-links {
          list-style: none;
          padding: 0;
        }

        .about-footer-links li {
          margin-bottom: 8px;
        }

        .about-footer-link {
          color: #9ca3af;
          text-decoration: none;
          font-size: 14px;
          transition: color 0.3s ease;
        }

        .about-footer-link:hover {
          color: #dc2626;
        }

        .about-footer-bottom {
          border-top: 1px solid rgba(220, 38, 38, 0.1);
          padding-top: 20px;
          text-align: center;
        }

        .about-footer-bottom p {
          font-size: 14px;
          color: #6b7280;
        }

        /* ========== RESPONSIVE ========== */
        @media (max-width: 1024px) {
          .about-hero-title {
            font-size: 34px;
          }

          .about-mission-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .about-mission-image-wrapper {
            max-width: 100%;
          }

          .about-features-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .about-team-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .about-footer-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .navbar-links {
            display: none;
          }

          .navbar-actions .nav-btn-login {
            display: none;
          }

          .about-hero {
            min-height: 40vh;
            padding: 80px 0 40px;
            background-attachment: scroll !important;
          }

          .about-hero-title {
            font-size: 28px;
          }

          .about-hero-description {
            font-size: 15px;
          }

          .about-stats-container {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }

          .about-stat-number {
            font-size: 30px;
          }

          .about-features-grid {
            grid-template-columns: 1fr;
          }

          .about-team-grid {
            grid-template-columns: 1fr;
            max-width: 350px;
            margin: 0 auto;
          }

          .about-footer-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }

          .about-mission-title,
          .about-features-title,
          .about-team-title,
          .about-cta-title {
            font-size: 28px;
          }

          .about-mission-img {
            min-height: 250px;
          }

          .about-mission-image-title {
            font-size: 18px;
          }

          .about-mission-image-overlay {
            padding: 20px;
          }

          .about-mission-image-text {
            font-size: 13px;
            max-width: 100%;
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

          .about-hero-title {
            font-size: 24px;
          }

          .about-hero-description {
            font-size: 14px;
          }

          .about-hero-btn-primary,
          .about-hero-btn-secondary {
            padding: 10px 20px;
            font-size: 14px;
          }

          .about-stats-container {
            grid-template-columns: 1fr 1fr;
            gap: 16px;
          }

          .about-stat-number {
            font-size: 26px;
          }

          .about-mission-title,
          .about-features-title,
          .about-team-title,
          .about-cta-title {
            font-size: 24px;
          }

          .about-mission-text {
            font-size: 14px;
          }

          .about-feature-card {
            padding: 18px;
          }

          .about-team-card {
            padding: 18px;
          }

          .about-mission-img {
            min-height: 200px;
          }

          .about-mission-image-icon-wrapper {
            padding: 6px 10px;
          }

          .about-mission-image-icon {
            width: 18px;
            height: 18px;
          }

          .about-mission-image-title {
            font-size: 16px;
          }

          .about-mission-image-text {
            font-size: 12px;
          }

          .about-mission-image-overlay {
            padding: 15px;
          }
        }
      `}</style>
    </div>
  );
};

export default About;