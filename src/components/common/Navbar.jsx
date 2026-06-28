// src/components/auth/Login.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../hooks/useAuth';
import { EyeIcon, EyeSlashIcon, FireIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
// 👇 Import the Navbar – adjust the path if necessary
import Navbar from '../common/Navbar';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const canvasRef = useRef(null);
  
  const { register, handleSubmit, formState: { errors } } = useForm();

  // ===== PARTICLE SYSTEM =====
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let animationId;
    let particles = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = (Math.random() - 0.5) * 0.6;
        this.speedY = (Math.random() - 0.5) * 0.6;
        this.opacity = Math.random() * 0.5 + 0.2;
        this.pulseSpeed = 0.01 + Math.random() * 0.02;
        this.pulsePhase = Math.random() * Math.PI * 2;
        this.red = 200 + Math.random() * 55;
        this.green = 20 + Math.random() * 40;
        this.blue = 20 + Math.random() * 40;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.pulsePhase += this.pulseSpeed;

        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;

        this.currentOpacity = this.opacity * (0.6 + 0.4 * Math.sin(this.pulsePhase));
      }

      draw() {
        const gradient = ctx.createRadialGradient(
          this.x, this.y, 0,
          this.x, this.y, this.size * 4
        );
        gradient.addColorStop(0, `rgba(${this.red}, ${this.green}, ${this.blue}, ${this.currentOpacity})`);
        gradient.addColorStop(0.5, `rgba(${this.red * 0.6}, ${this.green * 0.4}, ${this.blue * 0.4}, ${this.currentOpacity * 0.4})`);
        gradient.addColorStop(1, `rgba(${this.red}, ${this.green}, ${this.blue}, 0)`);
        
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 4, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 80, 80, ${this.currentOpacity * 0.8})`;
        ctx.fill();
      }
    }

    const particleCount = Math.min(60, Math.floor((canvas.width * canvas.height) / 20000));
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 150) {
            const opacity = (1 - distance / 150) * 0.12;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(220, 38, 38, ${opacity})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  const onSubmit = async (data) => {
    setLoading(true);
    const result = await login(data.email, data.password);
    setLoading(false);
    
    if (result.success) {
      const role = result.user?.role;
      if (role === 'admin') navigate('/admin/dashboard');
      else if (role === 'trainer') navigate('/trainer/dashboard');
      else navigate('/member/dashboard');
    }
  };

  // Detect mobile for Navbar (optional)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="login-page">
      {/* Background Canvas */}
      <canvas ref={canvasRef} className="login-canvas"></canvas>
      
      {/* Animated Gradient Orbs */}
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
      <div className="orb orb-3"></div>
      
      {/* Gradient Overlay */}
      <div className="login-gradient-overlay"></div>
      
      {/* Glow Lines */}
      <div className="glow-line glow-line-1"></div>
      <div className="glow-line glow-line-2"></div>

      {/* ═══ NAVBAR (added) ═══ */}
      <Navbar
        toggleSidebar={() => {}}        // no-op for login page
        isMobile={isMobile}
        user={null}                     // not logged in
      />

      {/* Content – centered below navbar */}
      <div className="login-content">
        {/* Brand Logo */}
        <div className="login-brand animate-float">
          <div className="login-brand-icon-wrapper">
            <div className="login-brand-icon-glow"></div>
            <FireIcon className="login-brand-icon" />
          </div>
          <div className="login-brand-text-wrapper">
            <span className="login-brand-text">FitSync <span className="login-brand-text-red">Pro</span></span>
            <span className="login-brand-tagline">Your Fitness Journey Starts Here</span>
          </div>
        </div>

        {/* Glass Card */}
        <div className="login-glass-wrapper">
          <div className="login-glass-glow"></div>
          <div className="login-glass-border"></div>
          
          <form onSubmit={handleSubmit(onSubmit)} className="login-form">
            <div className="login-header">
              <div className="login-header-decoration">
                <span className="login-header-dot"></span>
                <span className="login-header-line"></span>
                <span className="login-header-dot"></span>
              </div>
              <h2 className="login-title">Welcome Back</h2>
              <p className="login-subtitle">Sign in to your account to continue</p>
            </div>

            {/* Email Field */}
            <div className="login-field">
              <label htmlFor="email" className="login-label">
                Email Address
              </label>
              <div className="login-input-wrapper">
                <input
                  {...register('email', { 
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address'
                    }
                  })}
                  type="email"
                  id="email"
                  className={`login-input ${errors.email ? 'login-input-error' : ''}`}
                  placeholder="Enter your email"
                />
                <div className="login-input-focus"></div>
              </div>
              {errors.email && (
                <p className="login-error">{errors.email.message}</p>
              )}
            </div>

            {/* Password Field */}
            <div className="login-field">
              <label htmlFor="password" className="login-label">
                Password
              </label>
              <div className="login-input-wrapper">
                <input
                  {...register('password', { 
                    required: 'Password is required',
                    minLength: {
                      value: 6,
                      message: 'Password must be at least 6 characters'
                    }
                  })}
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  className={`login-input ${errors.password ? 'login-input-error' : ''}`}
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="login-password-toggle"
                >
                  {showPassword ? (
                    <EyeSlashIcon className="login-password-icon" />
                  ) : (
                    <EyeIcon className="login-password-icon" />
                  )}
                </button>
                <div className="login-input-focus"></div>
              </div>
              {errors.password && (
                <p className="login-error">{errors.password.message}</p>
              )}
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="login-options">
              <div className="login-remember">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="login-checkbox"
                />
                <label htmlFor="remember-me" className="login-remember-label">
                  Remember me
                </label>
              </div>
              <Link to="/forgot-password" className="login-forgot">
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="login-btn"
            >
              {loading ? (
                <span className="login-btn-loading">
                  <svg className="login-btn-spinner" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="login-btn-spinner-circle" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="login-btn-spinner-path" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Logging in...
                </span>
              ) : (
                <span className="login-btn-text">
                  Sign In
                  <ArrowRightIcon className="login-btn-icon" />
                </span>
              )}
            </button>

            {/* Sign Up Link */}
            <div className="login-footer">
              <p className="login-footer-text">
                Don't have an account?{' '}
                <Link to="/register" className="login-footer-link">
                  Sign up
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>

      {/* ========== INLINE STYLES ========== */}
      <style>{`
        /* ========== PAGE CONTAINER – column layout ========== */
        .login-page {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background: #0a0a0a;
          position: relative;
          overflow: hidden;
          padding: 0;
        }

        /* ========== NAVBAR – on top of everything ========== */
        .login-page > nav {
          position: relative;
          z-index: 10;
          flex-shrink: 0;
        }

        /* ========== CONTENT – takes remaining space & centres ========== */
        .login-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 20px;
          position: relative;
          z-index: 2;
        }

        /* ========== CONTAINER (card max-width) ========== */
        .login-container {
          width: 100%;
          max-width: 440px;
          margin: 0 auto;
        }

        /* ========== CANVAS (particles) – fixed behind ========== */
        .login-canvas {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 0;
          pointer-events: none;
        }

        /* ========== ANIMATED ORBS ========== */
        .orb {
          position: fixed;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.4;
          pointer-events: none;
          z-index: 1;
          animation: orbFloat 8s ease-in-out infinite;
        }

        .orb-1 {
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(220, 38, 38, 0.3), transparent 70%);
          top: -100px;
          left: -100px;
          animation-delay: 0s;
        }

        .orb-2 {
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(180, 20, 20, 0.2), transparent 70%);
          bottom: -80px;
          right: -80px;
          animation-delay: -3s;
        }

        .orb-3 {
          width: 300px;
          height: 300px;
          background: radial-gradient(circle, rgba(220, 38, 38, 0.15), transparent 70%);
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          animation-delay: -5s;
          animation-duration: 12s;
        }

        @keyframes orbFloat {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(50px, -30px) scale(1.1); }
          50% { transform: translate(-20px, 40px) scale(0.9); }
          75% { transform: translate(30px, 20px) scale(1.05); }
        }

        /* ========== GLOW LINES ========== */
        .glow-line {
          position: fixed;
          z-index: 1;
          pointer-events: none;
          opacity: 0.1;
        }

        .glow-line-1 {
          width: 2px;
          height: 100%;
          background: linear-gradient(to bottom, transparent, rgba(220, 38, 38, 0.2), transparent);
          left: 10%;
          top: 0;
          animation: linePulse 4s ease-in-out infinite;
        }

        .glow-line-2 {
          width: 2px;
          height: 100%;
          background: linear-gradient(to bottom, transparent, rgba(220, 38, 38, 0.15), transparent);
          right: 15%;
          top: 0;
          animation: linePulse 5s ease-in-out infinite reverse;
        }

        @keyframes linePulse {
          0%, 100% { opacity: 0.05; }
          50% { opacity: 0.15; }
        }

        /* ========== GRADIENT OVERLAY ========== */
        .login-gradient-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 1;
          background: 
            radial-gradient(ellipse at 20% 50%, rgba(180, 20, 20, 0.12) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 50%, rgba(220, 38, 38, 0.06) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 100%, rgba(200, 30, 30, 0.04) 0%, transparent 40%),
            linear-gradient(135deg, #0a0a0a 0%, #1a0505 25%, #0f0a0a 50%, #0a0a0a 100%);
          pointer-events: none;
        }

        /* ========== BRAND LOGO ========== */
        .login-brand {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 14px;
          margin-bottom: 28px;
        }

        .login-brand-icon-wrapper {
          position: relative;
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, rgba(220, 38, 38, 0.2), rgba(180, 20, 20, 0.05));
          border-radius: 18px;
          border: 1px solid rgba(220, 38, 38, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 60px rgba(220, 38, 38, 0.05);
          animation: pulseGlow 3s ease-in-out infinite;
          overflow: hidden;
        }

        .login-brand-icon-glow {
          position: absolute;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle at center, rgba(220, 38, 38, 0.1), transparent 70%);
          animation: iconGlow 2s ease-in-out infinite;
        }

        @keyframes iconGlow {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }

        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 40px rgba(220, 38, 38, 0.05); }
          50% { box-shadow: 0 0 80px rgba(220, 38, 38, 0.12); }
        }

        .login-brand-icon {
          width: 34px;
          height: 34px;
          color: #dc2626;
          position: relative;
          z-index: 1;
        }

        .login-brand-text-wrapper {
          display: flex;
          flex-direction: column;
        }

        .login-brand-text {
          font-size: 30px;
          font-weight: 800;
          color: #ffffff;
          letter-spacing: -0.5px;
          line-height: 1.1;
          text-shadow: 0 0 40px rgba(220, 38, 38, 0.05);
        }

        .login-brand-text-red {
          color: #dc2626;
          text-shadow: 0 0 40px rgba(220, 38, 38, 0.1);
        }

        .login-brand-tagline {
          font-size: 12px;
          color: #9ca3af;
          letter-spacing: 2.5px;
          font-weight: 300;
          text-transform: uppercase;
          margin-top: 2px;
          background: linear-gradient(90deg, #9ca3af, #dc2626, #9ca3af);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmerText 4s linear infinite;
        }

        @keyframes shimmerText {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }

        /* ========== GLASS CARD ========== */
        .login-glass-wrapper {
          position: relative;
          border-radius: 24px;
          padding: 1px;
          background: linear-gradient(145deg, rgba(220, 38, 38, 0.15), rgba(220, 38, 38, 0.02));
          width: 100%;
          max-width: 440px;
        }

        .login-glass-glow {
          position: absolute;
          inset: -2px;
          border-radius: 26px;
          background: conic-gradient(
            from 0deg,
            transparent 0%,
            rgba(220, 38, 38, 0.05) 20%,
            transparent 40%,
            rgba(220, 38, 38, 0.08) 60%,
            transparent 80%,
            rgba(220, 38, 38, 0.05) 100%
          );
          opacity: 0;
          transition: opacity 0.6s ease;
          pointer-events: none;
          animation: rotateGlow 8s linear infinite;
        }

        .login-glass-wrapper:hover .login-glass-glow {
          opacity: 1;
        }

        @keyframes rotateGlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .login-glass-border {
          position: absolute;
          inset: 0;
          border-radius: 24px;
          border: 1px solid rgba(220, 38, 38, 0.08);
          pointer-events: none;
        }

        .login-form {
          position: relative;
          background: linear-gradient(145deg, rgba(17, 24, 39, 0.85), rgba(0, 0, 0, 0.85));
          border-radius: 24px;
          padding: 40px 36px;
          backdrop-filter: blur(40px);
          -webkit-backdrop-filter: blur(40px);
          border: 1px solid rgba(255, 255, 255, 0.03);
          box-shadow: 
            0 40px 100px rgba(0, 0, 0, 0.6),
            inset 0 1px 0 rgba(255, 255, 255, 0.03);
        }

        /* ========== HEADER DECORATION ========== */
        .login-header {
          text-align: center;
          margin-bottom: 32px;
        }

        .login-header-decoration {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-bottom: 16px;
        }

        .login-header-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #dc2626;
          opacity: 0.4;
        }

        .login-header-line {
          flex: 0 0 40px;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(220, 38, 38, 0.2), transparent);
        }

        .login-title {
          font-size: 28px;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 6px;
          letter-spacing: -0.5px;
        }

        .login-subtitle {
          font-size: 14px;
          color: #9ca3af;
        }

        /* ========== FIELDS ========== */
        .login-field {
          margin-bottom: 20px;
        }

        .login-label {
          display: block;
          font-size: 13px;
          font-weight: 500;
          color: #d1d5db;
          margin-bottom: 6px;
          letter-spacing: 0.3px;
        }

        .login-input-wrapper {
          position: relative;
        }

        .login-input {
          width: 100%;
          padding: 13px 48px 13px 16px;
          background: rgba(0, 0, 0, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.04);
          border-radius: 12px;
          color: #ffffff;
          font-size: 14px;
          transition: all 0.3s ease;
          outline: none;
          box-sizing: border-box;
          position: relative;
          z-index: 2;
        }

        .login-input:focus {
          border-color: rgba(220, 38, 38, 0.3);
          background: rgba(0, 0, 0, 0.7);
        }

        .login-input::placeholder {
          color: #6b7280;
        }

        .login-input-focus {
          position: absolute;
          inset: 0;
          border-radius: 12px;
          background: radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(220, 38, 38, 0.03), transparent 70%);
          opacity: 0;
          transition: opacity 0.3s ease;
          pointer-events: none;
          z-index: 1;
        }

        .login-input:focus ~ .login-input-focus {
          opacity: 1;
        }

        .login-input-error {
          border-color: rgba(239, 68, 68, 0.3);
        }

        .login-input-error:focus {
          border-color: rgba(239, 68, 68, 0.3);
        }

        .login-error {
          margin-top: 4px;
          font-size: 12px;
          color: #ef4444;
        }

        .login-password-toggle {
          position: absolute;
          top: 50%;
          right: 12px;
          transform: translateY(-50%);
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          cursor: pointer;
          z-index: 3;
          padding: 6px;
          border-radius: 6px;
          transition: background 0.3s ease;
        }

        .login-password-toggle:hover {
          background: rgba(255, 255, 255, 0.06);
        }

        .login-password-icon {
          width: 20px;
          height: 20px;
          color: #6b7280;
          transition: color 0.3s ease;
        }

        .login-password-toggle:hover .login-password-icon {
          color: #d1d5db;
        }

        /* ========== OPTIONS ========== */
        .login-options {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 28px;
        }

        .login-remember {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .login-checkbox {
          width: 18px;
          height: 18px;
          accent-color: #dc2626;
          border-radius: 4px;
          cursor: pointer;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(0, 0, 0, 0.3);
        }

        .login-remember-label {
          font-size: 13px;
          color: #d1d5db;
          cursor: pointer;
        }

        .login-forgot {
          font-size: 13px;
          color: #dc2626;
          text-decoration: none;
          transition: color 0.3s ease;
          font-weight: 500;
        }

        .login-forgot:hover {
          color: #ef4444;
          text-decoration: underline;
        }

        /* ========== SUBMIT BUTTON ========== */
        .login-btn {
          width: 100%;
          padding: 14px 24px;
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          color: #ffffff;
          border: none;
          border-radius: 12px;
          font-weight: 600;
          font-size: 15px;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          position: relative;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(220, 38, 38, 0.15);
        }

        .login-btn::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(
            45deg,
            transparent 40%,
            rgba(255, 255, 255, 0.06) 50%,
            transparent 60%
          );
          transform: translateX(-100%) rotate(45deg);
          transition: transform 0.6s ease;
        }

        .login-btn:hover:not(:disabled)::before {
          transform: translateX(100%) rotate(45deg);
        }

        .login-btn:hover:not(:disabled) {
          background: linear-gradient(135deg, #b91c1c, #991b1b);
          transform: scale(1.02);
          box-shadow: 0 8px 40px rgba(220, 38, 38, 0.3);
        }

        .login-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: scale(0.98);
        }

        .login-btn-text {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .login-btn-icon {
          width: 18px;
          height: 18px;
          transition: transform 0.3s ease;
        }

        .login-btn:hover:not(:disabled) .login-btn-icon {
          transform: translateX(4px);
        }

        /* ========== LOADING STATE ========== */
        .login-btn-loading {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .login-btn-spinner {
          width: 20px;
          height: 20px;
          animation: loginSpin 0.8s linear infinite;
        }

        .login-btn-spinner-circle {
          opacity: 0.25;
        }
        .login-btn-spinner-path {
          opacity: 0.75;
        }

        @keyframes loginSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        /* ========== FOOTER ========== */
        .login-footer {
          text-align: center;
          margin-top: 24px;
          padding-top: 20px;
          border-top: 1px solid rgba(255, 255, 255, 0.03);
        }

        .login-footer-text {
          font-size: 14px;
          color: #9ca3af;
        }

        .login-footer-link {
          color: #dc2626;
          text-decoration: none;
          font-weight: 600;
          transition: color 0.3s ease;
        }

        .login-footer-link:hover {
          color: #ef4444;
          text-decoration: underline;
        }

        /* ========== ANIMATIONS ========== */
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }

        .animate-float {
          animation: float 4s ease-in-out infinite;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .login-glass-wrapper {
          animation: slideUp 0.6s ease-out forwards;
        }

        /* ========== RESPONSIVE ========== */
        @media (max-width: 768px) {
          .login-content {
            padding: 16px;
          }
          .login-form {
            padding: 32px 24px;
          }
          .login-title {
            font-size: 24px;
          }
          .login-brand-text {
            font-size: 24px;
          }
          .login-brand-icon-wrapper {
            width: 50px;
            height: 50px;
          }
          .login-brand-icon {
            width: 28px;
            height: 28px;
          }
          .login-input {
            padding: 12px 44px 12px 14px;
            font-size: 13px;
          }
          .orb-1 { width: 300px; height: 300px; }
          .orb-2 { width: 250px; height: 250px; }
          .orb-3 { width: 200px; height: 200px; }
        }

        @media (max-width: 480px) {
          .login-content {
            padding: 12px;
          }
          .login-form {
            padding: 24px 18px;
            border-radius: 20px;
          }
          .login-title {
            font-size: 22px;
          }
          .login-subtitle {
            font-size: 13px;
          }
          .login-brand {
            gap: 12px;
            margin-bottom: 24px;
          }
          .login-brand-text {
            font-size: 22px;
          }
          .login-brand-tagline {
            font-size: 10px;
            letter-spacing: 1.5px;
          }
          .login-brand-icon-wrapper {
            width: 44px;
            height: 44px;
            border-radius: 14px;
          }
          .login-brand-icon {
            width: 24px;
            height: 24px;
          }
          .login-input {
            padding: 11px 40px 11px 14px;
            font-size: 13px;
          }
          .login-password-icon {
            width: 18px;
            height: 18px;
          }
          .login-password-toggle {
            right: 10px;
          }
          .login-btn {
            padding: 12px 20px;
            font-size: 14px;
          }
          .login-options {
            flex-direction: column;
            gap: 12px;
            align-items: flex-start;
          }
          .login-remember-label {
            font-size: 12px;
          }
          .login-forgot {
            font-size: 12px;
          }
          .login-footer-text {
            font-size: 13px;
          }
          .login-glass-wrapper {
            border-radius: 20px;
          }
          .login-glass-border {
            border-radius: 20px;
          }
          .orb-1 { width: 200px; height: 200px; }
          .orb-2 { width: 150px; height: 150px; }
          .orb-3 { width: 120px; height: 120px; }
        }

        @media (max-width: 360px) {
          .login-form {
            padding: 18px 14px;
          }
          .login-title {
            font-size: 20px;
          }
          .login-brand-text {
            font-size: 20px;
          }
          .login-brand-icon-wrapper {
            width: 38px;
            height: 38px;
          }
          .login-brand-icon {
            width: 20px;
            height: 20px;
          }
          .login-input {
            padding: 9px 36px 9px 12px;
            font-size: 12px;
          }
          .login-password-icon {
            width: 16px;
            height: 16px;
          }
          .login-password-toggle {
            right: 8px;
            padding: 4px;
          }
          .login-btn {
            padding: 10px 16px;
            font-size: 13px;
          }
        }
      `}</style>
    </div>
  );
};

export default Login;