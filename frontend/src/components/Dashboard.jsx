import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Calendar, 
  Clock, 
  Users, 
  BookOpen, 
  TrendingUp, 
  Star,
  MessageCircle,
  DollarSign
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalSessions: 0,
    upcomingSessions: 0,
    completedSessions: 0,
    totalStudents: 0,
    totalTutors: 0,
    averageRating: 0
  });

  const [recentSessions, setRecentSessions] = useState([]);
  const [upcomingSessions, setUpcomingSessions] = useState([]);

  useEffect(() => {
    // Mock data for dashboard
    if (user?.role === 'student') {
      setStats({
        totalSessions: 12,
        upcomingSessions: 3,
        completedSessions: 9,
        totalTutors: 5,
        averageRating: 4.8
      });
      
      setUpcomingSessions([
        {
          id: 1,
          subject: 'Mathematics',
          tutor: 'Dr. Sarah Johnson',
          date: '2025-01-17',
          time: '2:00 PM',
          duration: '60 min'
        },
        {
          id: 2,
          subject: 'Physics',
          tutor: 'Prof. Michael Chen',
          date: '2025-01-18',
          time: '10:00 AM',
          duration: '90 min'
        }
      ]);
    } else {
      setStats({
        totalSessions: 28,
        upcomingSessions: 5,
        completedSessions: 23,
        totalStudents: 15,
        averageRating: 4.9,
        earnings: 1250
      });
      
      setUpcomingSessions([
        {
          id: 1,
          subject: 'Chemistry',
          student: 'Alex Rivera',
          date: '2025-01-17',
          time: '3:00 PM',
          duration: '45 min'
        },
        {
          id: 2,
          subject: 'Biology',
          student: 'Emma Thompson',
          date: '2025-01-17',
          time: '5:30 PM',
          duration: '60 min'
        }
      ]);
    }

    setRecentSessions([
      {
        id: 1,
        subject: 'Mathematics',
        partner: user?.role === 'student' ? 'Dr. Sarah Johnson' : 'John Smith',
        date: '2025-01-15',
        rating: 5,
        status: 'completed'
      },
      {
        id: 2,
        subject: 'Physics',
        partner: user?.role === 'student' ? 'Prof. Michael Chen' : 'Lisa Wang',
        date: '2025-01-14',
        rating: 4,
        status: 'completed'
      }
    ]);
  }, [user]);

  const StatCard = ({ icon: Icon, title, value, subtitle, color = 'blue' }) => (
    <div className={`stat-card stat-${color}`}>
      <div className="stat-icon">
        <Icon size={24} />
      </div>
      <div className="stat-content">
        <h3>{value}</h3>
        <p>{title}</p>
        {subtitle && <span>{subtitle}</span>}
      </div>
    </div>
  );

  const SessionCard = ({ session, isUpcoming = false }) => (
    <div className="session-card">
      <div className="session-info">
        <h4>{session.subject}</h4>
        <p>
          {user?.role === 'student' 
            ? (isUpcoming ? `with ${session.tutor}` : `with ${session.partner}`)
            : (isUpcoming ? `with ${session.student}` : `with ${session.partner}`)
          }
        </p>
        <div className="session-meta">
          <span className="session-date">
            <Calendar size={14} />
            {session.date}
          </span>
          {isUpcoming && (
            <span className="session-time">
              <Clock size={14} />
              {session.time}
            </span>
          )}
          {session.rating && (
            <span className="session-rating">
              <Star size={14} />
              {session.rating}/5
            </span>
          )}
        </div>
      </div>
      {isUpcoming && (
        <button className="btn btn-primary btn-sm">Join Session</button>
      )}
    </div>
  );

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Welcome back, {user?.name}!</h1>
        <p>Here's your learning journey overview</p>
      </div>

      <div className="stats-grid">
        <StatCard
          icon={Calendar}
          title="Total Sessions"
          value={stats.totalSessions}
          color="blue"
        />
        <StatCard
          icon={Clock}
          title="Upcoming Sessions"
          value={stats.upcomingSessions}
          color="green"
        />
        <StatCard
          icon={user?.role === 'student' ? Users : Users}
          title={user?.role === 'student' ? 'Tutors Connected' : 'Students Taught'}
          value={user?.role === 'student' ? stats.totalTutors : stats.totalStudents}
          color="purple"
        />
        <StatCard
          icon={Star}
          title="Average Rating"
          value={stats.averageRating}
          subtitle="⭐⭐⭐⭐⭐"
          color="yellow"
        />
        {user?.role === 'tutor' && (
          <StatCard
            icon={DollarSign}
            title="Total Earnings"
            value={`$${stats.earnings}`}
            color="green"
          />
        )}
      </div>

      <div className="dashboard-content">
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Upcoming Sessions</h2>
            <button className="btn btn-outline">View All</button>
          </div>
          <div className="sessions-list">
            {upcomingSessions.map(session => (
              <SessionCard key={session.id} session={session} isUpcoming />
            ))}
          </div>
        </div>

        <div className="dashboard-section">
          <div className="section-header">
            <h2>Recent Activity</h2>
            <button className="btn btn-outline">View All</button>
          </div>
          <div className="sessions-list">
            {recentSessions.map(session => (
              <SessionCard key={session.id} session={session} />
            ))}
          </div>
        </div>
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="actions-grid">
          <button className="action-card">
            <Calendar size={24} />
            <span>Book Session</span>
          </button>
          <button className="action-card">
            <MessageCircle size={24} />
            <span>Start Chat</span>
          </button>
          <button className="action-card">
            <BookOpen size={24} />
            <span>Browse Resources</span>
          </button>
          <button className="action-card">
            <Users size={24} />
            <span>Find {user?.role === 'student' ? 'Tutors' : 'Students'}</span>
          </button>
        </div>
      </div>

      <style jsx>{`
        .dashboard {
          max-width: 1200px;
          margin: 0 auto;
        }

        .dashboard-header {
          margin-bottom: 32px;
        }

        .dashboard-header h1 {
          font-size: 2rem;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 8px;
        }

        .dashboard-header p {
          color: #64748b;
          font-size: 1.1rem;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
          margin-bottom: 32px;
        }

        .stat-card {
          background: white;
          border-radius: 12px;
          padding: 24px;
          display: flex;
          align-items: center;
          gap: 16px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          transition: transform 0.2s ease;
        }

        .stat-card:hover {
          transform: translateY(-2px);
        }

        .stat-icon {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .stat-blue .stat-icon {
          background-color: #eff6ff;
          color: #3b82f6;
        }

        .stat-green .stat-icon {
          background-color: #f0fdf4;
          color: #10b981;
        }

        .stat-purple .stat-icon {
          background-color: #faf5ff;
          color: #8b5cf6;
        }

        .stat-yellow .stat-icon {
          background-color: #fffbeb;
          color: #f59e0b;
        }

        .stat-content h3 {
          font-size: 1.75rem;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 4px;
        }

        .stat-content p {
          color: #64748b;
          font-size: 0.875rem;
          margin-bottom: 4px;
        }

        .stat-content span {
          font-size: 0.75rem;
          color: #9ca3af;
        }

        .dashboard-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 32px;
          margin-bottom: 32px;
        }

        .dashboard-section {
          background: white;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          padding-bottom: 16px;
          border-bottom: 1px solid #e2e8f0;
        }

        .section-header h2 {
          font-size: 1.25rem;
          font-weight: 600;
          color: #1e293b;
        }

        .sessions-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .session-card {
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: border-color 0.2s ease;
        }

        .session-card:hover {
          border-color: #3b82f6;
        }

        .session-info h4 {
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 4px;
        }

        .session-info p {
          color: #64748b;
          font-size: 0.875rem;
          margin-bottom: 8px;
        }

        .session-meta {
          display: flex;
          gap: 16px;
          font-size: 0.75rem;
          color: #6b7280;
        }

        .session-meta span {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .btn-sm {
          padding: 6px 12px;
          font-size: 0.75rem;
        }

        .quick-actions {
          background: white;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }

        .quick-actions h2 {
          font-size: 1.25rem;
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 20px;
        }

        .actions-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 16px;
        }

        .action-card {
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          padding: 20px;
          background: white;
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          color: #64748b;
        }

        .action-card:hover {
          border-color: #3b82f6;
          color: #3b82f6;
          transform: translateY(-2px);
        }

        .action-card span {
          font-weight: 500;
          font-size: 0.875rem;
        }

        @media (max-width: 768px) {
          .dashboard-content {
            grid-template-columns: 1fr;
          }

          .stats-grid {
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          }

          .stat-card {
            flex-direction: column;
            text-align: center;
          }

          .session-card {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;