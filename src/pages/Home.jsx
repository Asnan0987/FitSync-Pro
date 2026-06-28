// src/pages/Home.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  UserGroupIcon, 
  ChartBarIcon, 
  CalendarIcon,
  FireIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  ShieldCheckIcon,
  DevicePhoneMobileIcon,
  UserCircleIcon,
  TrophyIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarSolidIcon } from '@heroicons/react/24/solid';

// ⬇️ IMPORT YOUR LOCAL IMAGE HERE ⬇️
import heroBg from '../assets/images/gym-background.jpg';

const Home = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
      icon: FireIcon,
      title: 'Fitness Analytics',
      description: 'Get deep insights into member performance and gym operations.'
    },
    {
      icon: ShieldCheckIcon,
      title: 'Secure Platform',
      description: 'Enterprise-grade security with role-based access control.'
    },
    {
      icon: DevicePhoneMobileIcon,
      title: 'Mobile Ready',
      description: 'Full responsive design that works on all devices and screen sizes.'
    }
  ];

  const testimonials = [
    {
      name: 'Ahmed Raza',
      role: 'Gym Owner',
      content: 'FitSync Pro transformed my gym management completely. I now handle 200+ members with ease!',
      rating: 5
    },
    {
      name: 'Fatima Noor',
      role: 'Personal Trainer',
      content: 'The diet and workout planning features are incredible. My clients love the progress tracking!',
      rating: 5
    },
    {
      name: 'Usman Malik',
      role: 'Member',
      content: 'Best fitness app I\'ve used. The diet tracker and workout plans kept me motivated!',
      rating: 5
    }
  ];

  const stats = [
    { number: '500+', label: 'Active Gyms' },
    { number: '10K+', label: 'Happy Members' },
    { number: '98%', label: 'Satisfaction Rate' },
    { number: '24/7', label: 'Support Available' }
  ];

  const plans = [
    {
      name: 'Starter',
      price: '$29',
      description: 'Perfect for small gyms',
      features: ['Up to 50 Members', 'Basic Analytics', 'Email Support', '1 Trainer Account'],
      popular: false
    },
    {
      name: 'Pro',
      price: '$79',
      description: 'Best for growing gyms',
      features: ['Up to 200 Members', 'Advanced Analytics', 'Priority Support', '5 Trainer Accounts', 'Diet Planning', 'Workout Planning'],
      popular: true
    },
    {
      name: 'Enterprise',
      price: '$199',
      description: 'For large fitness centers',
      features: ['Unlimited Members', 'Custom Analytics', '24/7 Support', 'Unlimited Trainers', 'Advanced Features', 'API Access'],
      popular: false
    }
  ];

  return (
    <div className="home-page">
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
        className="hero-section"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="hero-overlay"></div>
        
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-left animate-slideInLeft">
              <h1 className="hero-title">
                Transform Your{' '}
                <span className="hero-title-gradient">Gym</span>{' '}
                Management
              </h1>
              <p className="hero-description">
                Streamline your fitness center operations with our comprehensive management system.
                From member tracking to diet planning, we've got you covered.
              </p>
              <div className="hero-buttons">
                <Link to="/register" className="hero-btn-primary">
                  Start Free Trial
                  <ArrowRightIcon className="hero-btn-icon" />
                </Link>
                <Link to="/about" className="hero-btn-secondary">
                  Learn More
                </Link>
              </div>
              <div className="hero-stats">
                <div className="hero-users">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="hero-user-avatar">
                      <UserCircleIcon className="hero-user-icon" />
                    </div>
                  ))}
                </div>
                <div>
                  <p className="hero-users-text">10,000+ Active Users</p>
                  <p className="hero-users-subtext">Join the community today</p>
                </div>
              </div>
            </div>

            <div className="hero-right animate-slideInRight">
              <div className="hero-stats-grid">
                <div className="hero-stat-card">
                  <div className="hero-stat-header">
                    <UserGroupIcon className="hero-stat-icon" />
                    <span className="hero-stat-label">Members</span>
                  </div>
                  <p className="hero-stat-number">150+</p>
                  <p className="hero-stat-change up">↑ 12% this month</p>
                </div>
                <div className="hero-stat-card">
                  <div className="hero-stat-header">
                    <ChartBarIcon className="hero-stat-icon" />
                    <span className="hero-stat-label">Revenue</span>
                  </div>
                  <p className="hero-stat-number">$12.5K</p>
                  <p className="hero-stat-change up">↑ 8% this month</p>
                </div>
                <div className="hero-stat-card">
                  <div className="hero-stat-header">
                    <CalendarIcon className="hero-stat-icon" />
                    <span className="hero-stat-label">Attendance</span>
                  </div>
                  <p className="hero-stat-number">85%</p>
                  <p className="hero-stat-change up">↑ 5% this month</p>
                </div>
                <div className="hero-stat-card">
                  <div className="hero-stat-header">
                    <TrophyIcon className="hero-stat-icon" />
                    <span className="hero-stat-label">Trainers</span>
                  </div>
                  <p className="hero-stat-number">8</p>
                  <p className="hero-stat-change up">↑ 2 new this month</p>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-stats-bottom">
            <div className="hero-stats-grid-bottom">
              <div className="hero-stat-card-bottom">
                <div className="hero-stat-header">
                  <UserGroupIcon className="hero-stat-icon" />
                  <span className="hero-stat-label">Members</span>
                </div>
                <p className="hero-stat-number">150+</p>
                <p className="hero-stat-change up">↑ 12% this month</p>
              </div>
              <div className="hero-stat-card-bottom">
                <div className="hero-stat-header">
                  <ChartBarIcon className="hero-stat-icon" />
                  <span className="hero-stat-label">Revenue</span>
                </div>
                <p className="hero-stat-number">$12.5K</p>
                <p className="hero-stat-change up">↑ 8% this month</p>
              </div>
              <div className="hero-stat-card-bottom">
                <div className="hero-stat-header">
                  <CalendarIcon className="hero-stat-icon" />
                  <span className="hero-stat-label">Attendance</span>
                </div>
                <p className="hero-stat-number">85%</p>
                <p className="hero-stat-change up">↑ 5% this month</p>
              </div>
              <div className="hero-stat-card-bottom">
                <div className="hero-stat-header">
                  <TrophyIcon className="hero-stat-icon" />
                  <span className="hero-stat-label">Trainers</span>
                </div>
                <p className="hero-stat-number">8</p>
                <p className="hero-stat-change up">↑ 2 new this month</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-container">
          {stats.map((stat, index) => (
            <div key={index} className="stats-item animate-fadeInUp" style={{ animationDelay: `${index * 100}ms` }}>
              <p className="stats-number">{stat.number}</p>
              <p className="stats-label">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-container">
          <div className="features-header">
            <h2 className="features-title">
              Why Choose{' '}
              <span className="features-title-gradient">FitSync Pro</span>?
            </h2>
            <p className="features-subtitle">
              Everything you need to run your gym efficiently and help your members achieve their fitness goals.
            </p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card animate-fadeInUp" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="feature-icon-wrapper">
                  <feature.icon className="feature-icon" />
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="testimonials-container">
          <div className="testimonials-header">
            <h2 className="testimonials-title">What Our Users Say</h2>
            <p className="testimonials-subtitle">
              Real stories from real people who transformed their gym management with FitSync Pro.
            </p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card animate-fadeInUp" style={{ animationDelay: `${index * 150}ms` }}>
                <div className="testimonial-stars">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <StarSolidIcon key={i} className="testimonial-star" />
                  ))}
                </div>
                <p className="testimonial-content">"{testimonial.content}"</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">
                    <UserCircleIcon className="testimonial-avatar-icon" />
                  </div>
                  <div>
                    <p className="testimonial-author-name">{testimonial.name}</p>
                    <p className="testimonial-author-role">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section - "Most Popular" Removed */}
      <section className="pricing-section">
        <div className="pricing-container">
          <div className="pricing-header">
            <h2 className="pricing-title">
              Choose Your{' '}
              <span className="pricing-title-gradient">Plan</span>
            </h2>
            <p className="pricing-subtitle">
              Select the plan that works best for your gym.
            </p>
          </div>
          <div className="pricing-grid">
            {plans.map((plan, index) => (
              <div key={index} className={`pricing-card animate-fadeInUp`} style={{ animationDelay: `${index * 150}ms` }}>
                {/* "Most Popular" badge removed */}
                <h3 className="pricing-plan-name">{plan.name}</h3>
                <p className="pricing-plan-desc">{plan.description}</p>
                <p className="pricing-price">
                  {plan.price}
                  <span className="pricing-price-period">/month</span>
                </p>
                <ul className="pricing-features">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="pricing-feature">
                      <CheckCircleIcon className="pricing-feature-icon" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/register"
                  className="pricing-btn"
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-container">
          <h2 className="cta-title">
            Ready to{' '}
            <span className="cta-title-gradient">Transform</span>{' '}
            Your Gym?
          </h2>
          <p className="cta-description">
            Join thousands of gym owners who trust FitSync Pro to manage their operations and grow their business.
          </p>
          <div className="cta-buttons">
            <Link to="/register" className="cta-btn-primary">
              Start Free Trial
              <ArrowRightIcon className="cta-btn-icon" />
            </Link>
            <Link to="/contact" className="cta-btn-secondary">
              Contact Sales
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-grid">
            <div>
              <div className="footer-brand">
                <FireIcon className="footer-brand-icon" />
                <span className="footer-brand-text">FitSync <span className="footer-brand-text-red">Pro</span></span>
              </div>
              <p className="footer-brand-desc">
                Complete gym management solution for modern fitness centers.
              </p>
            </div>
            <div>
              <h4 className="footer-heading">Product</h4>
              <ul className="footer-links">
                <li><Link to="/features" className="footer-link">Features</Link></li>
                <li><Link to="/pricing" className="footer-link">Pricing</Link></li>
                <li><Link to="/integrations" className="footer-link">Integrations</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="footer-heading">Company</h4>
              <ul className="footer-links">
                <li><Link to="/about" className="footer-link">About</Link></li>
                <li><Link to="/careers" className="footer-link">Careers</Link></li>
                <li><Link to="/contact" className="footer-link">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="footer-heading">Support</h4>
              <ul className="footer-links">
                <li><Link to="/help" className="footer-link">Help Center</Link></li>
                <li><Link to="/privacy" className="footer-link">Privacy Policy</Link></li>
                <li><Link to="/terms" className="footer-link">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 FitSync Pro. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style>{`
        /* ========== HOME PAGE STYLES ========== */
        .home-page {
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

        /* ========== HERO SECTION ========== */
        .hero-section {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding: 120px 0 60px;
          background-color: #000000;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
        }

        .hero-container {
          position: relative;
          z-index: 2;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
          width: 100%;
        }

        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
          margin-bottom: 50px;
        }

        .hero-left {
          display: flex;
          flex-direction: column;
        }

        .hero-right {
          display: flex;
          justify-content: flex-end;
        }

        .hero-title {
          font-size: 56px;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 24px;
        }

        .hero-title-gradient {
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-description {
          font-size: 18px;
          color: #d1d5db;
          line-height: 1.6;
          margin-bottom: 32px;
          max-width: 520px;
        }

        .hero-buttons {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
          margin-bottom: 40px;
        }

        .hero-btn-primary {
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

        .hero-btn-primary:hover {
          background: #b91c1c;
          transform: scale(1.05);
        }

        .hero-btn-icon {
          width: 20px;
          height: 20px;
        }

        .hero-btn-secondary {
          display: inline-flex;
          align-items: center;
          padding: 14px 32px;
          border: 1px solid rgba(255, 255, 255, 0.3);
          color: #ffffff;
          border-radius: 10px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .hero-btn-secondary:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: rgba(255, 255, 255, 0.5);
        }

        .hero-stats {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .hero-users {
          display: flex;
        }

        .hero-user-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          border: 2px solid #000000;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-left: -8px;
        }

        .hero-user-avatar:first-child {
          margin-left: 0;
        }

        .hero-user-icon {
          width: 24px;
          height: 24px;
          color: #9ca3af;
        }

        .hero-users-text {
          font-size: 14px;
          font-weight: 600;
          color: #ffffff;
        }

        .hero-users-subtext {
          font-size: 12px;
          color: #9ca3af;
        }

        .hero-stats-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          width: 100%;
          max-width: 380px;
        }

        .hero-stat-card {
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(220, 38, 38, 0.3);
          border-radius: 12px;
          padding: 16px;
          transition: all 0.3s ease;
        }

        .hero-stat-card:hover {
          border-color: rgba(220, 38, 38, 0.7);
          transform: translateY(-4px);
          box-shadow: 0 10px 30px rgba(220, 38, 38, 0.15);
        }

        .hero-stat-header {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 8px;
        }

        .hero-stat-icon {
          width: 20px;
          height: 20px;
          color: #dc2626;
        }

        .hero-stat-label {
          font-size: 13px;
          color: #9ca3af;
        }

        .hero-stat-number {
          font-size: 28px;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 4px;
        }

        .hero-stat-change {
          font-size: 12px;
        }

        .hero-stat-change.up {
          color: #22c55e;
        }

        .hero-stats-bottom {
          display: none;
          margin-top: 30px;
        }

        .hero-stats-grid-bottom {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          max-width: 600px;
          margin: 0 auto;
        }

        .hero-stat-card-bottom {
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(220, 38, 38, 0.3);
          border-radius: 12px;
          padding: 16px;
          transition: all 0.3s ease;
        }

        .hero-stat-card-bottom:hover {
          border-color: rgba(220, 38, 38, 0.7);
          transform: translateY(-4px);
        }

        /* ========== STATS SECTION ========== */
        .stats-section {
          padding: 60px 0;
          border-top: 1px solid rgba(220, 38, 38, 0.15);
          border-bottom: 1px solid rgba(220, 38, 38, 0.15);
          background: linear-gradient(180deg, #000000, rgba(220, 38, 38, 0.05));
        }

        .stats-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 32px;
        }

        .stats-item {
          text-align: center;
        }

        .stats-number {
          font-size: 40px;
          font-weight: 800;
          color: #dc2626;
        }

        .stats-label {
          font-size: 14px;
          color: #9ca3af;
          margin-top: 4px;
        }

        /* ========== ANIMATIONS ========== */
        .animate-slideInLeft {
          animation: slideInLeft 0.8s ease-out forwards;
        }

        .animate-slideInRight {
          animation: slideInRight 0.8s ease-out forwards;
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
          opacity: 0;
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

        /* ========== FEATURES SECTION ========== */
        .features-section {
          padding: 80px 0;
        }

        .features-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .features-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .features-title {
          font-size: 40px;
          font-weight: 700;
          margin-bottom: 16px;
        }

        .features-title-gradient {
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .features-subtitle {
          font-size: 18px;
          color: #9ca3af;
          max-width: 600px;
          margin: 0 auto;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .feature-card {
          background: linear-gradient(135deg, rgba(17, 24, 39, 0.9), rgba(0, 0, 0, 0.9));
          border: 1px solid rgba(220, 38, 38, 0.15);
          border-radius: 16px;
          padding: 24px;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          cursor: pointer;
          position: relative;
          overflow: hidden;
        }

        .feature-card::before {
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

        .feature-card:hover::before {
          opacity: 1;
        }

        .feature-card:hover {
          transform: translateY(-12px) scale(1.02);
          border-color: rgba(220, 38, 38, 0.6);
          box-shadow: 
            0 20px 60px rgba(220, 38, 38, 0.25),
            0 0 40px rgba(220, 38, 38, 0.1),
            inset 0 1px 0 rgba(220, 38, 38, 0.2);
        }

        .feature-icon-wrapper {
          width: 48px;
          height: 48px;
          background: rgba(220, 38, 38, 0.15);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
          transition: all 0.4s ease;
        }

        .feature-card:hover .feature-icon-wrapper {
          background: rgba(220, 38, 38, 0.3);
          transform: scale(1.1) rotate(-5deg);
          box-shadow: 0 0 30px rgba(220, 38, 38, 0.2);
        }

        .feature-icon {
          width: 24px;
          height: 24px;
          color: #dc2626;
          transition: all 0.4s ease;
        }

        .feature-card:hover .feature-icon {
          color: #ef4444;
          transform: scale(1.1);
        }

        .feature-title {
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 8px;
          transition: color 0.3s ease;
        }

        .feature-card:hover .feature-title {
          color: #dc2626;
        }

        .feature-description {
          font-size: 14px;
          color: #9ca3af;
          line-height: 1.6;
          transition: color 0.3s ease;
        }

        .feature-card:hover .feature-description {
          color: #d1d5db;
        }

        /* ========== TESTIMONIALS ========== */
        .testimonials-section {
          padding: 80px 0;
          background: linear-gradient(180deg, rgba(220, 38, 38, 0.05), #000000);
        }

        .testimonials-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .testimonials-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .testimonials-title {
          font-size: 40px;
          font-weight: 700;
          margin-bottom: 16px;
        }

        .testimonials-subtitle {
          font-size: 18px;
          color: #9ca3af;
          max-width: 600px;
          margin: 0 auto;
        }

        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .testimonial-card {
          background: linear-gradient(135deg, rgba(17, 24, 39, 0.9), rgba(0, 0, 0, 0.9));
          border: 1px solid rgba(220, 38, 38, 0.15);
          border-radius: 16px;
          padding: 24px;
          transition: all 0.3s ease;
        }

        .testimonial-card:hover {
          transform: translateY(-4px);
          border-color: rgba(220, 38, 38, 0.4);
          box-shadow: 0 10px 30px rgba(220, 38, 38, 0.1);
        }

        .testimonial-stars {
          display: flex;
          gap: 4px;
          margin-bottom: 16px;
        }

        .testimonial-star {
          width: 18px;
          height: 18px;
          color: #eab308;
        }

        .testimonial-content {
          font-size: 15px;
          color: #d1d5db;
          line-height: 1.6;
          margin-bottom: 16px;
        }

        .testimonial-author {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .testimonial-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(220, 38, 38, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .testimonial-avatar-icon {
          width: 24px;
          height: 24px;
          color: #dc2626;
        }

        .testimonial-author-name {
          font-size: 14px;
          font-weight: 600;
        }

        .testimonial-author-role {
          font-size: 12px;
          color: #9ca3af;
        }

        /* ========== PRICING SECTION - "Most Popular" Removed ========== */
        .pricing-section {
          padding: 80px 0;
        }

        .pricing-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .pricing-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .pricing-title {
          font-size: 40px;
          font-weight: 700;
          margin-bottom: 16px;
        }

        .pricing-title-gradient {
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .pricing-subtitle {
          font-size: 18px;
          color: #9ca3af;
        }

        .pricing-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        /* ✅ PRICING CARD - CLEAN & PROFESSIONAL */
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
          transform: scale(1) translateY(0);
        }

        /* Glow border effect */
        .pricing-card::before {
          content: '';
          position: absolute;
          inset: -2px;
          border-radius: 18px;
          background: linear-gradient(135deg, transparent 40%, rgba(220, 38, 38, 0.5) 100%);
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
          background: radial-gradient(circle at center, rgba(220, 38, 38, 0.06), transparent 70%);
          opacity: 0;
          transition: opacity 0.4s ease;
          pointer-events: none;
          border-radius: 16px;
        }

        /* ✅ POP UP ANIMATION ON HOVER */
        .pricing-card:hover {
          transform: scale(1.03) translateY(-12px);
          border-color: rgba(220, 38, 38, 0.6);
          box-shadow: 
            0 25px 70px rgba(220, 38, 38, 0.3),
            0 0 50px rgba(220, 38, 38, 0.1);
        }

        .pricing-card:hover::before {
          opacity: 1;
        }

        .pricing-card:hover::after {
          opacity: 1;
        }

        .pricing-plan-name {
          font-size: 22px;
          font-weight: 700;
          margin-bottom: 8px;
          color: #ffffff;
          transition: color 0.3s ease;
        }

        .pricing-card:hover .pricing-plan-name {
          color: #dc2626;
        }

        .pricing-plan-desc {
          font-size: 14px;
          color: #9ca3af;
          margin-bottom: 16px;
        }

        .pricing-price {
          font-size: 40px;
          font-weight: 800;
          margin-bottom: 16px;
          color: #ffffff;
          transition: color 0.3s ease;
        }

        .pricing-card:hover .pricing-price {
          color: #dc2626;
        }

        .pricing-price-period {
          font-size: 16px;
          font-weight: 400;
          color: #9ca3af;
        }

        .pricing-features {
          list-style: none;
          padding: 0;
          text-align: left;
          margin-bottom: 24px;
          flex: 1;
        }

        .pricing-feature {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 0;
          font-size: 14px;
          color: #d1d5db;
          border-bottom: 1px solid rgba(255, 255, 255, 0.03);
          transition: all 0.3s ease;
        }

        .pricing-feature:last-child {
          border-bottom: none;
        }

        .pricing-card:hover .pricing-feature {
          color: #ffffff;
        }

        .pricing-feature-icon {
          width: 16px;
          height: 16px;
          color: #dc2626;
          flex-shrink: 0;
        }

        /* ✅ PRICING BUTTON */
        .pricing-btn {
          display: block;
          padding: 14px 24px;
          border-radius: 10px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
          letter-spacing: 0.5px;
          margin-top: auto;
          background: rgba(31, 41, 55, 0.8);
          color: #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        /* Button shine effect */
        .pricing-btn::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(
            45deg,
            transparent 40%,
            rgba(255, 255, 255, 0.15) 50%,
            transparent 60%
          );
          transform: translateX(-100%) rotate(45deg);
          transition: transform 0.6s ease;
        }

        .pricing-btn:hover::before {
          transform: translateX(100%) rotate(45deg);
        }

        .pricing-btn:hover {
          background: #dc2626;
          color: #ffffff;
          transform: translateY(-3px) scale(1.05);
          border-color: #dc2626;
          box-shadow: 0 8px 40px rgba(220, 38, 38, 0.3);
        }

        /* ========== CTA SECTION ========== */
        .cta-section {
          padding: 80px 0;
          border-top: 1px solid rgba(220, 38, 38, 0.15);
          border-bottom: 1px solid rgba(220, 38, 38, 0.15);
          background: linear-gradient(135deg, rgba(220, 38, 38, 0.1), rgba(0, 0, 0, 0.9));
        }

        .cta-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
          text-align: center;
        }

        .cta-title {
          font-size: 40px;
          font-weight: 700;
          margin-bottom: 16px;
        }

        .cta-title-gradient {
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .cta-description {
          font-size: 18px;
          color: #9ca3af;
          max-width: 600px;
          margin: 0 auto 32px;
        }

        .cta-buttons {
          display: flex;
          gap: 16px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .cta-btn-primary {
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

        .cta-btn-primary:hover {
          background: #b91c1c;
          transform: scale(1.05);
        }

        .cta-btn-icon {
          width: 20px;
          height: 20px;
        }

        .cta-btn-secondary {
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

        .cta-btn-secondary:hover {
          background: rgba(255, 255, 255, 0.05);
        }

        /* ========== FOOTER ========== */
        .footer {
          padding: 60px 0 24px;
          border-top: 1px solid rgba(220, 38, 38, 0.1);
        }

        .footer-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 40px;
          margin-bottom: 40px;
        }

        .footer-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
        }

        .footer-brand-icon {
          width: 28px;
          height: 28px;
          color: #dc2626;
        }

        .footer-brand-text {
          font-size: 20px;
          font-weight: 700;
          color: #ffffff;
        }

        .footer-brand-text-red {
          color: #dc2626;
        }

        .footer-brand-desc {
          font-size: 14px;
          color: #9ca3af;
          max-width: 300px;
          line-height: 1.6;
        }

        .footer-heading {
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 16px;
          color: #ffffff;
        }

        .footer-links {
          list-style: none;
          padding: 0;
        }

        .footer-links li {
          margin-bottom: 8px;
        }

        .footer-link {
          color: #9ca3af;
          text-decoration: none;
          font-size: 14px;
          transition: color 0.3s ease;
        }

        .footer-link:hover {
          color: #dc2626;
        }

        .footer-bottom {
          border-top: 1px solid rgba(220, 38, 38, 0.1);
          padding-top: 24px;
          text-align: center;
        }

        .footer-bottom p {
          font-size: 14px;
          color: #6b7280;
        }

        /* ========== RESPONSIVE ========== */
        @media (max-width: 1024px) {
          .hero-content {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .hero-right {
            justify-content: center;
          }

          .hero-stats-grid {
            max-width: 100%;
          }

          .hero-title {
            font-size: 44px;
          }

          .features-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .testimonials-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .pricing-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .hero-right {
            display: none;
          }

          .hero-stats-bottom {
            display: block;
          }
        }

        @media (max-width: 768px) {
          .navbar-links {
            display: none;
          }

          .navbar-actions .nav-btn-login {
            display: none;
          }

          .hero-title {
            font-size: 32px;
          }

          .hero-description {
            font-size: 16px;
            max-width: 100%;
          }

          .hero-stats-grid-bottom {
            grid-template-columns: 1fr 1fr;
          }

          .stats-container {
            grid-template-columns: repeat(2, 1fr);
            gap: 24px;
          }

          .features-grid {
            grid-template-columns: 1fr;
          }

          .testimonials-grid {
            grid-template-columns: 1fr;
          }

          .pricing-grid {
            grid-template-columns: 1fr;
            max-width: 420px;
            margin: 0 auto;
          }

          .footer-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }

          .hero-section {
            padding: 100px 0 40px;
            background-attachment: scroll !important;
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

          .hero-title {
            font-size: 28px;
          }

          .hero-stats-grid-bottom {
            grid-template-columns: 1fr 1fr;
            gap: 12px;
          }

          .hero-stat-card-bottom {
            padding: 12px;
          }

          .hero-stat-number {
            font-size: 22px;
          }

          .stats-number {
            font-size: 28px;
          }

          .features-title,
          .testimonials-title,
          .pricing-title,
          .cta-title {
            font-size: 28px;
          }

          .pricing-price {
            font-size: 32px;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;