import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeftIcon, FireIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const VerifyOTP = () => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(30);
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || '';
  const inputRefs = useRef([]);
  const canvasRef = useRef(null);

  // ===== PARTICLE SYSTEM (same as Register) =====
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

  // ===== OTP logic =====
  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }

    const interval = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(0, 1);
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    if (/^\d{6}$/.test(pastedData)) {
      const newOtp = pastedData.split('');
      setOtp(newOtp);
      inputRefs.current[5]?.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const otpValue = otp.join('');
    if (otpValue.length !== 6) {
      toast.error('Please enter all 6 digits');
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success('OTP verified successfully!');
      navigate('/reset-password', { state: { email, otp: otpValue } });
    } catch (error) {
      toast.error('Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    try {
      toast.success('New OTP sent to your email!');
      setTimer(30);
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();

      const interval = setInterval(() => {
        setTimer(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (error) {
      toast.error('Failed to resend OTP');
    }
  };

  return (
    <div className="register-page">
      {/* Background Canvas */}
      <canvas ref={canvasRef} className="register-canvas"></canvas>

      {/* Animated Gradient Orbs */}
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
      <div className="orb orb-3"></div>

      {/* Gradient Overlay */}
      <div className="register-gradient-overlay"></div>

      {/* Glow Lines */}
      <div className="glow-line glow-line-1"></div>
      <div className="glow-line glow-line-2"></div>

      {/* Content */}
      <div className="register-container">
        {/* Brand Logo */}
        <div className="register-brand animate-float">
          <div className="register-brand-icon-wrapper">
            <div className="register-brand-icon-glow"></div>
            <FireIcon className="register-brand-icon" />
          </div>
          <div className="register-brand-text-wrapper">
            <span className="register-brand-text">FitSync <span className="register-brand-text-red">Pro</span></span>
            <span className="register-brand-tagline">Your Fitness Journey Starts Here</span>
          </div>
        </div>

        {/* Glass Card */}
        <div className="register-glass-wrapper">
          <div className="register-glass-glow"></div>
          <div className="register-glass-border"></div>

          <form onSubmit={handleSubmit} className="register-form">
            {/* Back link */}
            <Link to="/forgot-password" className="register-back-link">
              <ArrowLeftIcon />
              Back
            </Link>

            <div className="register-header">
              <div className="register-header-decoration">
                <span className="register-header-dot"></span>
                <span className="register-header-line"></span>
                <span className="register-header-dot"></span>
              </div>
              <h2 className="register-title">Verify OTP</h2>
              <p className="register-subtitle">
                Enter the 6‑digit code sent to <strong>{email || 'your email'}</strong>
              </p>
            </div>

            {/* OTP Inputs */}
            <div className="register-field">
              <label className="register-label">Enter OTP</label>
              <div className="register-otp-wrapper" onPaste={handlePaste}>
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={el => inputRefs.current[index] = el}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    className="register-otp-input"
                    autoComplete="off"
                  />
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <button type="submit" disabled={loading} className="register-btn">
              {loading ? (
                <span className="register-btn-loading">
                  <svg className="register-btn-spinner" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="register-btn-spinner-circle" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="register-btn-spinner-path" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Verifying...
                </span>
              ) : (
                <span className="register-btn-text">Verify OTP</span>
              )}
            </button>

            {/* Resend / Timer */}
            <div className="register-footer">
              {timer > 0 ? (
                <p className="register-footer-text">Resend OTP in {timer}s</p>
              ) : (
                <button type="button" onClick={handleResendOTP} className="register-footer-link">
                  Resend OTP
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* ===== INLINE STYLES ===== */}
      <style>{`
        /* ========== PAGE CONTAINER ========== */
        .register-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #0a0a0a;
          position: relative;
          overflow: hidden;
          padding: 20px;
        }

        /* ========== CANVAS (PARTICLES) ========== */
        .register-canvas {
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
        .register-gradient-overlay {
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

        /* ========== CONTAINER ========== */
        .register-container {
          width: 100%;
          max-width: 480px;
          margin: 0 auto;
          padding: 20px 0;
          position: relative;
          z-index: 2;
        }

        /* ========== BRAND LOGO ========== */
        .register-brand {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 14px;
          margin-bottom: 28px;
        }

        .register-brand-icon-wrapper {
          position: relative;
          width: 56px;
          height: 56px;
          background: linear-gradient(135deg, rgba(220, 38, 38, 0.2), rgba(180, 20, 20, 0.05));
          border-radius: 16px;
          border: 1px solid rgba(220, 38, 38, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 60px rgba(220, 38, 38, 0.05);
          animation: pulseGlow 3s ease-in-out infinite;
          overflow: hidden;
        }

        .register-brand-icon-glow {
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

        .register-brand-icon {
          width: 30px;
          height: 30px;
          color: #dc2626;
          position: relative;
          z-index: 1;
        }

        .register-brand-text-wrapper {
          display: flex;
          flex-direction: column;
        }

        .register-brand-text {
          font-size: 28px;
          font-weight: 800;
          color: #ffffff;
          letter-spacing: -0.5px;
          line-height: 1.1;
          text-shadow: 0 0 40px rgba(220, 38, 38, 0.05);
        }

        .register-brand-text-red {
          color: #dc2626;
          text-shadow: 0 0 40px rgba(220, 38, 38, 0.1);
        }

        .register-brand-tagline {
          font-size: 11px;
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
        .register-glass-wrapper {
          position: relative;
          border-radius: 24px;
          padding: 1px;
          background: linear-gradient(145deg, rgba(220, 38, 38, 0.15), rgba(220, 38, 38, 0.02));
        }

        .register-glass-glow {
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

        .register-glass-wrapper:hover .register-glass-glow {
          opacity: 1;
        }

        @keyframes rotateGlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .register-glass-border {
          position: absolute;
          inset: 0;
          border-radius: 24px;
          border: 1px solid rgba(220, 38, 38, 0.08);
          pointer-events: none;
        }

        .register-form {
          position: relative;
          background: linear-gradient(145deg, rgba(17, 24, 39, 0.85), rgba(0, 0, 0, 0.85));
          border-radius: 24px;
          padding: 36px 32px;
          backdrop-filter: blur(40px);
          -webkit-backdrop-filter: blur(40px);
          border: 1px solid rgba(255, 255, 255, 0.03);
          box-shadow: 
            0 40px 100px rgba(0, 0, 0, 0.6),
            inset 0 1px 0 rgba(255, 255, 255, 0.03);
        }

        /* ========== HEADER DECORATION ========== */
        .register-header {
          text-align: center;
          margin-bottom: 28px;
        }

        .register-header-decoration {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-bottom: 14px;
        }

        .register-header-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #dc2626;
          opacity: 0.4;
        }

        .register-header-line {
          flex: 0 0 40px;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(220, 38, 38, 0.2), transparent);
        }

        .register-title {
          font-size: 26px;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 4px;
          letter-spacing: -0.5px;
        }

        .register-subtitle {
          font-size: 14px;
          color: #9ca3af;
        }

        .register-subtitle strong {
          color: #ffffff;
        }

        /* ========== FIELDS ========== */
        .register-field {
          margin-bottom: 16px;
        }

        .register-label {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          font-weight: 500;
          color: #d1d5db;
          margin-bottom: 6px;
          letter-spacing: 0.3px;
        }

        .register-label-icon {
          width: 16px;
          height: 16px;
          color: #dc2626;
        }

        /* ========== OTP INPUTS ========== */
        .register-otp-wrapper {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-top: 4px;
        }

        .register-otp-input {
          width: 48px;
          height: 56px;
          text-align: center;
          font-size: 24px;
          font-weight: 600;
          background: rgba(0, 0, 0, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 12px;
          color: #ffffff;
          transition: all 0.3s ease;
          outline: none;
        }

        .register-otp-input:focus {
          border-color: rgba(220, 38, 38, 0.4);
          background: rgba(0, 0, 0, 0.7);
          box-shadow: 0 0 20px rgba(220, 38, 38, 0.05);
        }

        .register-otp-input::placeholder {
          color: #6b7280;
        }

        /* ========== SUBMIT BUTTON ========== */
        .register-btn {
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
          margin-top: 4px;
        }

        .register-btn::before {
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

        .register-btn:hover:not(:disabled)::before {
          transform: translateX(100%) rotate(45deg);
        }

        .register-btn:hover:not(:disabled) {
          background: linear-gradient(135deg, #b91c1c, #991b1b);
          transform: scale(1.02);
          box-shadow: 0 8px 40px rgba(220, 38, 38, 0.3);
        }

        .register-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: scale(0.98);
        }

        .register-btn-text {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .register-btn-icon {
          width: 18px;
          height: 18px;
          transition: transform 0.3s ease;
        }

        .register-btn:hover:not(:disabled) .register-btn-icon {
          transform: translateX(4px);
        }

        /* ========== LOADING STATE ========== */
        .register-btn-loading {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .register-btn-spinner {
          width: 20px;
          height: 20px;
          animation: registerSpin 0.8s linear infinite;
        }

        .register-btn-spinner-circle {
          opacity: 0.25;
        }
        .register-btn-spinner-path {
          opacity: 0.75;
        }

        @keyframes registerSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        /* ========== FOOTER ========== */
        .register-footer {
          text-align: center;
          margin-top: 20px;
          padding-top: 18px;
          border-top: 1px solid rgba(255, 255, 255, 0.03);
        }

        .register-footer-text {
          font-size: 14px;
          color: #9ca3af;
        }

        .register-footer-link {
          color: #dc2626;
          text-decoration: none;
          font-weight: 600;
          transition: color 0.3s ease;
          background: none;
          border: none;
          cursor: pointer;
          font-size: 14px;
        }

        .register-footer-link:hover {
          color: #ef4444;
          text-decoration: underline;
        }

        /* ========== BACK LINK ========== */
        .register-back-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: #9ca3af;
          font-size: 14px;
          text-decoration: none;
          transition: color 0.3s ease;
          margin-bottom: 16px;
        }

        .register-back-link:hover {
          color: #ffffff;
        }

        .register-back-link svg {
          width: 18px;
          height: 18px;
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

        .register-glass-wrapper {
          animation: slideUp 0.6s ease-out forwards;
        }

        /* ========== RESPONSIVE ========== */
        @media (max-width: 768px) {
          .register-container { padding: 16px; }
          .register-form { padding: 28px 24px; }
          .register-title { font-size: 24px; }
          .register-brand-text { font-size: 24px; }
          .register-brand-icon-wrapper { width: 48px; height: 48px; }
          .register-brand-icon { width: 26px; height: 26px; }
          .orb-1 { width: 300px; height: 300px; }
          .orb-2 { width: 250px; height: 250px; }
          .orb-3 { width: 200px; height: 200px; }
          .register-otp-input { width: 42px; height: 50px; font-size: 20px; }
          .register-otp-wrapper { gap: 8px; }
        }

        @media (max-width: 480px) {
          .register-page { padding: 12px; }
          .register-container { padding: 12px; }
          .register-form { padding: 24px 18px; border-radius: 20px; }
          .register-title { font-size: 22px; }
          .register-subtitle { font-size: 13px; }
          .register-brand { gap: 12px; margin-bottom: 20px; }
          .register-brand-text { font-size: 22px; }
          .register-brand-tagline { font-size: 10px; letter-spacing: 1.5px; }
          .register-brand-icon-wrapper { width: 44px; height: 44px; border-radius: 14px; }
          .register-brand-icon { width: 24px; height: 24px; }
          .register-btn { padding: 12px 20px; font-size: 14px; }
          .register-footer-text { font-size: 13px; }
          .register-glass-wrapper { border-radius: 20px; }
          .register-glass-border { border-radius: 20px; }
          .register-field { margin-bottom: 14px; }
          .orb-1 { width: 200px; height: 200px; }
          .orb-2 { width: 150px; height: 150px; }
          .orb-3 { width: 120px; height: 120px; }
          .register-otp-input { width: 38px; height: 44px; font-size: 18px; }
          .register-otp-wrapper { gap: 6px; }
        }

        @media (max-width: 360px) {
          .register-form { padding: 18px 14px; }
          .register-title { font-size: 20px; }
          .register-brand-text { font-size: 20px; }
          .register-brand-icon-wrapper { width: 38px; height: 38px; }
          .register-brand-icon { width: 20px; height: 20px; }
          .register-btn { padding: 10px 16px; font-size: 13px; }
          .register-label { font-size: 12px; }
          .register-otp-input { width: 32px; height: 40px; font-size: 16px; }
          .register-otp-wrapper { gap: 4px; }
        }
      `}</style>
    </div>
  );
};

export default VerifyOTP;