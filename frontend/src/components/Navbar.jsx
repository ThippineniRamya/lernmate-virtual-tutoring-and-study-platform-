import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Home, 
  Users, 
  Calendar, 
  BookOpen, 
  MessageCircle, 
  Sparkles,
  LogOut, 
  User
} from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: Home },
    { path: '/profiles', label: 'Profiles', icon: Users },
    { path: '/sessions', label: 'Sessions', icon: Calendar },
    { path: '/resources', label: 'Resources', icon: BookOpen },
    { path: '/chat', label: 'Chat', icon: MessageCircle },
    { path: '/ai-chat', label: 'AI Chat', icon: Sparkles }
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <h2>LearnMate</h2>
        </div>
        
        <div className="navbar-nav">
          {navItems.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className={`nav-link ${location.pathname === path ? 'active' : ''}`}
            >
              <Icon size={18} />
              <span>{label}</span>
            </Link>
          ))}
        </div>

        <div className="navbar-user">
          <div className="user-info">
            <User size={20} />
            <span>{user?.name}</span>
            <span className={`user-role ${user?.role}`}>{user?.role}</span>
          </div>
          <button onClick={logout} className="btn btn-outline logout-btn">
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </div>
      
      <style>{`
        .navbar {
          background: white;
          border-bottom: 1px solid #e2e8f0;
          padding: 12px 0;
          position: sticky;
          top: 0;
          z-index: 100;
        }
        
        .navbar-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        
        .navbar-brand h2 {
          color: #3b82f6;
          font-weight: 700;
          font-size: 1.5rem;
        }
        
        .navbar-nav {
          display: flex;
          gap: 24px;
        }
        
        .nav-link {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          text-decoration: none;
          color: #64748b;
          border-radius: 8px;
          transition: all 0.2s ease;
          font-weight: 500;
        }
        
        .nav-link:hover,
        .nav-link.active {
          color: #3b82f6;
          background-color: #eff6ff;
        }
        
        .navbar-user {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        
        .user-info {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.875rem;
        }
        
        .user-role {
          padding: 2px 8px;
          border-radius: 12px;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
        }
        
        .user-role.student {
          background-color: #dbeafe;
          color: #1e40af;
        }
        
        .user-role.tutor {
          background-color: #d1fae5;
          color: #065f46;
        }
        
        .logout-btn {
          padding: 6px 12px;
          font-size: 0.875rem;
        }
        
        @media (max-width: 768px) {
          .navbar-container {
            padding: 0 16px;
          }
          
          .navbar-nav {
            display: none;
          }
          
          .user-info span:first-of-type {
            display: none;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;