import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, GraduationCap } from 'lucide-react';

const Login = () => {
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'student'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const userData = {
      ...formData,
      id: Date.now().toString(),
      joinedDate: new Date().toISOString(),
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.name}`
    };
    login(userData);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="login-container">
      <div className="login-content">
        <div className="login-card">
          <div className="login-header">
            <h1>Welcome to LearnMate</h1>
            <p>Your virtual tutoring and study platform</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-input"
                required
                placeholder="Enter your full name"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-input"
                required
                placeholder="Enter your email"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Role</label>
              <div className="role-selection">
                <label className={`role-option ${formData.role === 'student' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="role"
                    value="student"
                    checked={formData.role === 'student'}
                    onChange={handleChange}
                  />
                  <User size={24} />
                  <span>Student</span>
                  <p>Learn from expert tutors</p>
                </label>

                <label className={`role-option ${formData.role === 'tutor' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="role"
                    value="tutor"
                    checked={formData.role === 'tutor'}
                    onChange={handleChange}
                  />
                  <GraduationCap size={24} />
                  <span>Tutor</span>
                  <p>Share your knowledge</p>
                </label>
              </div>
            </div>

            <button type="submit" className="btn btn-primary login-btn">
              Get Started
            </button>
          </form>
        </div>
        <div className="login-illustration">
          {/* Inline SVG illustration for learning/education */}
          <div className="illustration-content">
            <svg width="380" height="380" viewBox="0 0 340 340" fill="none" xmlns="http://www.w3.org/2000/svg">
              <ellipse cx="170" cy="300" rx="120" ry="20" fill="#e0e7ff"/>
              <rect x="90" y="120" width="160" height="100" rx="16" fill="#a5b4fc"/>
              <rect x="110" y="140" width="120" height="60" rx="8" fill="#fff"/>
              <rect x="130" y="160" width="80" height="10" rx="5" fill="#a5b4fc"/>
              <rect x="130" y="180" width="60" height="8" rx="4" fill="#c7d2fe"/>
              <rect x="130" y="195" width="40" height="6" rx="3" fill="#c7d2fe"/>
              <circle cx="170" cy="110" r="30" fill="#6366f1"/>
              <ellipse cx="170" cy="110" rx="18" ry="8" fill="#fff" fillOpacity="0.7"/>
              <rect x="160" y="90" width="20" height="10" rx="5" fill="#fff"/>
              <rect x="155" y="120" width="30" height="8" rx="4" fill="#818cf8"/>
              <rect x="170" y="128" width="10" height="10" rx="5" fill="#818cf8"/>
            </svg>
            <div className="platform-description">
              <div className="flying-icons">
                {/* Graduation Cap */}
                <svg className="icon cap" width="36" height="36" viewBox="0 0 48 48" fill="none"><path d="M24 6L44 16L24 26L4 16L24 6Z" fill="#4338ca"/><path d="M44 16V24" stroke="#4338ca" strokeWidth="2" strokeLinecap="round"/><path d="M24 26V42" stroke="#4338ca" strokeWidth="2" strokeLinecap="round"/><ellipse cx="24" cy="34" rx="10" ry="4" fill="#a5b4fc"/></svg>
                {/* Paper */}
                <svg className="icon paper" width="32" height="32" viewBox="0 0 32 32" fill="none"><rect x="6" y="6" width="20" height="20" rx="3" fill="#fff" stroke="#6366f1" strokeWidth="2"/><line x1="10" y1="12" x2="22" y2="12" stroke="#6366f1" strokeWidth="1.5"/><line x1="10" y1="16" x2="22" y2="16" stroke="#6366f1" strokeWidth="1.5"/><line x1="10" y1="20" x2="18" y2="20" stroke="#6366f1" strokeWidth="1.5"/></svg>
                {/* Pen */}
                <svg className="icon pen" width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="6" y="20" width="16" height="2" rx="1" fill="#6366f1"/><rect x="13" y="6" width="2" height="12" rx="1" fill="#4338ca"/><rect x="12" y="4" width="4" height="4" rx="2" fill="#a5b4fc"/></svg>
              </div>
              <span className="platform-slogan">Empowering Minds. Connecting Learners.</span>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .login-container {
          min-height: 100vh;
          min-width: 100vw;
          width: 100vw;
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          margin: 0;
          padding: 0;
        }
        .login-content {
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: center;
          background: rgba(255,255,255,0.05);
          width: 100vw;
          height: 100vh;
          max-width: 1200px;
          max-height: 700px;
          box-shadow: 0 8px 32px rgba(60,60,120,0.10);
          border-radius: 32px;
          overflow: hidden;
        }
        .login-card {
          background: white;
          border-radius: 0 32px 32px 0;
          box-shadow: none;
          padding: 48px 40px;
          width: 50%;
          min-width: 340px;
          max-width: 480px;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .login-header {
          text-align: center;
          margin-bottom: 32px;
        }
        .login-header h1 {
          font-size: 2.2rem;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 8px;
        }
        .login-header p {
          color: #64748b;
        }
        .login-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .form-label {
          font-weight: 600;
          color: #374151;
          font-size: 0.875rem;
        }
        .form-input {
          padding: 12px 16px;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          font-size: 0.95rem;
          transition: border-color 0.2s ease;
        }
        .form-input:focus {
          outline: none;
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        }
        .role-selection {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }
        .role-option {
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          padding: 20px 16px;
          text-align: center;
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }
        .role-option input {
          display: none;
        }
        .role-option span {
          font-weight: 600;
          color: #374151;
        }
        .role-option p {
          font-size: 0.75rem;
          color: #6b7280;
          margin: 0;
        }
        .role-option:hover {
          border-color: #3b82f6;
          background-color: #f8fafc;
        }
        .role-option.selected {
          border-color: #3b82f6;
          background-color: #eff6ff;
          color: #1e40af;
        }
        .login-btn {
          width: 100%;
          padding: 14px;
          font-size: 1rem;
          font-weight: 600;
          margin-top: 12px;
        }
        .login-illustration {
          width: 50%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #a5b4fc 0%, #6366f1 100%);
        }
        .illustration-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          width: 100%;
          padding: 0 12px;
        }
        .platform-description {
          margin-top: 24px;
          background: rgba(255,255,255,0.95);
          border-radius: 16px;
          padding: 20px 24px;
          max-width: 350px;
          box-shadow: 0 4px 16px rgba(60,60,120,0.07);
          text-align: center;
        }
        .platform-description h2 {
          font-size: 1.3rem;
          font-weight: 700;
          color: #4338ca;
          margin-bottom: 10px;
        }
        .platform-description p {
          color: #374151;
          font-size: 1rem;
          line-height: 1.6;
          margin: 0;
        }
        .platform-slogan {
          display: block;
          font-size: 1.25rem;
          font-weight: 700;
          color: #4338ca;
          letter-spacing: 0.5px;
          margin-top: 10px;
          margin-bottom: 0;
          text-align: center;
          text-shadow: 0 2px 8px rgba(67,56,202,0.08);
        }
        .login-illustration svg {
          width: 80%;
          max-width: 400px;
          height: auto;
        }
        .flying-icons {
          position: relative;
          width: 100%;
          height: 48px;
          margin-bottom: 8px;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          gap: 12px;
          pointer-events: none;
        }
        .flying-icons .icon {
          position: absolute;
          bottom: 0;
          opacity: 0.75;
          filter: drop-shadow(0 2px 8px #a5b4fc88) blur(0.5px);
          animation: flyUp 3.5s linear infinite;
          will-change: transform, opacity;
          transition: filter 0.2s;
        }
        .flying-icons .cap {
          left: 12%;
          width: 22px;
          height: 22px;
          animation-delay: 0s;
          animation-duration: 3.5s;
          z-index: 2;
        }
        .flying-icons .paper {
          left: 48%;
          width: 18px;
          height: 18px;
          animation-delay: 1.2s;
          animation-duration: 4.2s;
          z-index: 1;
        }
        .flying-icons .pen {
          left: 78%;
          width: 15px;
          height: 15px;
          animation-delay: 2.1s;
          animation-duration: 3.8s;
          z-index: 3;
        }
        @keyframes flyUp {
          0% {
            transform: translateY(0) scale(1) rotate(-8deg) translateX(0);
            opacity: 0.75;
            filter: drop-shadow(0 2px 8px #a5b4fc88) blur(0.5px);
          }
          30% {
            filter: drop-shadow(0 4px 16px #6366f1cc) blur(1px);
          }
          50% {
            transform: translateY(-30px) scale(1.08) rotate(8deg) translateX(8px);
            opacity: 0.95;
            filter: drop-shadow(0 6px 18px #6366f1cc) blur(1.5px);
          }
          80% {
            transform: translateY(-60px) scale(1.13) rotate(-10deg) translateX(-8px);
            opacity: 0.7;
            filter: drop-shadow(0 2px 8px #a5b4fc88) blur(0.5px);
          }
          100% {
            transform: translateY(-90px) scale(1.15) rotate(-12deg) translateX(0);
            opacity: 0;
            filter: drop-shadow(0 2px 8px #a5b4fc88) blur(0.5px);
          }
        }
        @media (max-width: 900px) {
          .login-content {
            flex-direction: column;
            max-width: 98vw;
            max-height: none;
            border-radius: 24px;
          }
          .login-card, .login-illustration {
            width: 100%;
            min-width: 0;
            border-radius: 0;
            height: auto;
            max-width: none;
          }
          .login-illustration {
            min-height: 220px;
            padding: 24px 0;
          }
          .platform-description {
            margin-top: 18px;
            padding: 16px 8px;
            max-width: 95vw;
          }
        }
        @media (max-width: 600px) {
          .login-content {
            box-shadow: none;
            border-radius: 0;
            padding: 0;
          }
          .login-card {
            padding: 18px 8px;
          }
          .login-illustration {
            display: none;
          }
        }
      `}</style>
    </div>
  );
};

export default Login;