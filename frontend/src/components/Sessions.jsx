import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Calendar, 
  Clock, 
  User, 
  Video, 
  Plus, 
  Filter,
  Search,
  ChevronLeft,
  ChevronRight,
  X,
  Check
} from 'lucide-react';
import { format, addDays, startOfWeek, addWeeks, subWeeks, isSameDay } from 'date-fns';
import VideoSession from './VideoSession';

const Sessions = () => {
  const { user } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeVideoSession, setActiveVideoSession] = useState(null);

  const [bookingData, setBookingData] = useState({
    subject: '',
    tutor: '',
    date: '',
    time: '',
    duration: '60',
    notes: ''
  });

  const weekStart = startOfWeek(currentWeek, { weekStartsOn: 1 });
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const timeSlots = [
    '09:00', '10:00', '11:00', '12:00', '13:00', 
    '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'
  ];

  useEffect(() => {
    // Mock sessions data
    const mockSessions = [
      {
        id: 1,
        subject: 'Mathematics',
        partner: user?.role === 'student' ? 'Dr. Sarah Johnson' : 'John Smith',
        date: '2025-01-17',
        time: '14:00',
        duration: 60,
        status: 'upcoming',
        notes: 'Calculus review session',
        meetingLink: 'https://meet.example.com/math-session'
      },
      {
        id: 2,
        subject: 'Physics',
        partner: user?.role === 'student' ? 'Prof. Michael Chen' : 'Lisa Wang',
        date: '2025-01-18',
        time: '10:00',
        duration: 90,
        status: 'upcoming',
        notes: 'Quantum mechanics introduction'
      },
      {
        id: 3,
        subject: 'Chemistry',
        partner: user?.role === 'student' ? 'Dr. Emily Davis' : 'Alex Rivera',
        date: '2025-01-15',
        time: '16:00',
        duration: 45,
        status: 'completed',
        notes: 'Organic chemistry basics'
      },
      {
        id: 4,
        subject: 'Biology',
        partner: user?.role === 'student' ? 'Prof. James Wilson' : 'Emma Thompson',
        date: '2025-01-16',
        time: '15:00',
        duration: 60,
        status: 'cancelled',
        notes: 'Cell biology structures'
      }
    ];

    setSessions(mockSessions);
  }, [user]);

  const filteredSessions = sessions.filter(session => {
    const matchesSearch = session.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         session.partner.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || session.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getSessionsForDate = (date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    return sessions.filter(session => session.date === dateStr);
  };

  const handleBookSession = () => {
    const newSession = {
      id: Date.now(),
      ...bookingData,
      partner: bookingData.tutor,
      status: 'upcoming',
      meetingLink: `https://meet.example.com/session-${Date.now()}`
    };
    
    setSessions(prev => [...prev, newSession]);
    setShowBookingModal(false);
    setBookingData({
      subject: '',
      tutor: '',
      date: '',
      time: '',
      duration: '60',
      notes: ''
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'upcoming': return 'status-upcoming';
      case 'completed': return 'status-completed';
      case 'cancelled': return 'status-cancelled';
      default: return 'status-upcoming';
    }
  };

  const SessionCard = ({ session }) => (
    <div className={`session-card ${getStatusColor(session.status)}`}>
      <div className="session-info">
        <h4>{session.subject}</h4>
        <p>{user?.role === 'student' ? 'with' : 'for'} {session.partner}</p>
        <div className="session-meta">
          <span className="session-time">
            <Clock size={14} />
            {session.time} ({session.duration} min)
          </span>
          <span className="session-date">
            <Calendar size={14} />
            {format(new Date(session.date), 'MMM dd, yyyy')}
          </span>
        </div>
        {session.notes && (
          <p className="session-notes">{session.notes}</p>
        )}
      </div>
      
      <div className="session-actions">
        <span className={`status-badge ${getStatusColor(session.status)}`}>
          {session.status}
        </span>
        {session.status === 'upcoming' && (
          <button 
            onClick={() => setActiveVideoSession(session)}
            className="btn btn-primary btn-sm"
          >
            <Video size={14} />
            Join
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="sessions">
      <div className="sessions-header">
        <div className="header-content">
          <h1>Sessions</h1>
          <p>Manage your tutoring sessions and schedule</p>
        </div>
        
        {user?.role === 'student' && (
          <button 
            onClick={() => setShowBookingModal(true)}
            className="btn btn-primary"
          >
            <Plus size={16} />
            Book Session
          </button>
        )}
      </div>

      <div className="sessions-filters">
        <div className="search-bar">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search sessions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-dropdown">
          <Filter size={16} />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Sessions</option>
            <option value="upcoming">Upcoming</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      <div className="sessions-content">
        <div className="calendar-view">
          <div className="calendar-header">
            <h3>Weekly Calendar</h3>
            <div className="calendar-navigation">
              <button 
                onClick={() => setCurrentWeek(subWeeks(currentWeek, 1))}
                className="nav-button"
              >
                <ChevronLeft size={20} />
              </button>
              <span className="week-label">
                {format(weekStart, 'MMM dd')} - {format(addDays(weekStart, 6), 'MMM dd, yyyy')}
              </span>
              <button 
                onClick={() => setCurrentWeek(addWeeks(currentWeek, 1))}
                className="nav-button"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="calendar-grid">
            <div className="time-column">
              <div className="time-header"></div>
              {timeSlots.map(time => (
                <div key={time} className="time-slot">{time}</div>
              ))}
            </div>

            {weekDays.map(day => (
              <div key={day.toISOString()} className="day-column">
                <div className={`day-header ${isSameDay(day, new Date()) ? 'today' : ''}`}>
                  <span className="day-name">{format(day, 'EEE')}</span>
                  <span className="day-number">{format(day, 'd')}</span>
                </div>
                
                <div className="day-sessions">
                  {timeSlots.map(time => {
                    const daySession = getSessionsForDate(day).find(s => s.time === time);
                    return (
                      <div key={time} className={`time-cell ${daySession ? 'has-session' : ''}`}>
                        {daySession && (
                          <div className={`mini-session ${getStatusColor(daySession.status)}`}>
                            <span className="mini-subject">{daySession.subject}</span>
                            <span className="mini-partner">{daySession.partner}</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="sessions-list">
          <h3>All Sessions</h3>
          <div className="sessions-grid">
            {filteredSessions.map(session => (
              <SessionCard key={session.id} session={session} />
            ))}
          </div>
        </div>
      </div>

      {showBookingModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h2>Book a Session</h2>
              <button 
                onClick={() => setShowBookingModal(false)}
                className="close-button"
              >
                <X size={20} />
              </button>
            </div>

            <div className="modal-content">
              <div className="form-group">
                <label className="form-label">Subject</label>
                <select
                  value={bookingData.subject}
                  onChange={(e) => setBookingData(prev => ({ ...prev, subject: e.target.value }))}
                  className="form-input"
                  required
                >
                  <option value="">Select Subject</option>
                  <option value="Mathematics">Mathematics</option>
                  <option value="Physics">Physics</option>
                  <option value="Chemistry">Chemistry</option>
                  <option value="Biology">Biology</option>
                  <option value="English">English</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Tutor</label>
                <select
                  value={bookingData.tutor}
                  onChange={(e) => setBookingData(prev => ({ ...prev, tutor: e.target.value }))}
                  className="form-input"
                  required
                >
                  <option value="">Select Tutor</option>
                  <option value="Dr. Sarah Johnson">Dr. Sarah Johnson</option>
                  <option value="Prof. Michael Chen">Prof. Michael Chen</option>
                  <option value="Emma Rodriguez">Emma Rodriguez</option>
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Date</label>
                  <input
                    type="date"
                    value={bookingData.date}
                    onChange={(e) => setBookingData(prev => ({ ...prev, date: e.target.value }))}
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Time</label>
                  <select
                    value={bookingData.time}
                    onChange={(e) => setBookingData(prev => ({ ...prev, time: e.target.value }))}
                    className="form-input"
                    required
                  >
                    <option value="">Select Time</option>
                    {timeSlots.map(time => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Duration (minutes)</label>
                <select
                  value={bookingData.duration}
                  onChange={(e) => setBookingData(prev => ({ ...prev, duration: e.target.value }))}
                  className="form-input"
                >
                  <option value="30">30 minutes</option>
                  <option value="45">45 minutes</option>
                  <option value="60">60 minutes</option>
                  <option value="90">90 minutes</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Notes (Optional)</label>
                <textarea
                  value={bookingData.notes}
                  onChange={(e) => setBookingData(prev => ({ ...prev, notes: e.target.value }))}
                  className="form-input form-textarea"
                  placeholder="Any specific topics or requirements..."
                />
              </div>
            </div>

            <div className="modal-actions">
              <button 
                onClick={() => setShowBookingModal(false)}
                className="btn btn-outline"
              >
                Cancel
              </button>
              <button 
                onClick={handleBookSession}
                className="btn btn-primary"
              >
                <Check size={16} />
                Book Session
              </button>
            </div>
          </div>
        </div>
      )}

      {activeVideoSession && (
        <VideoSession 
          session={activeVideoSession}
          onClose={() => setActiveVideoSession(null)}
        />
      )}

      <style>{`
        .sessions {
          max-width: 1200px;
          margin: 0 auto;
        }

        .sessions-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 32px;
        }

        .header-content h1 {
          font-size: 2rem;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 8px;
        }

        .header-content p {
          color: #64748b;
          font-size: 1.1rem;
        }

        .sessions-filters {
          background: white;
          border-radius: 12px;
          padding: 24px;
          margin-bottom: 32px;
          display: flex;
          gap: 20px;
          align-items: center;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }

        .search-bar {
          position: relative;
          flex: 1;
        }

        .search-bar svg {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: #9ca3af;
        }

        .search-input {
          width: 100%;
          padding: 12px 16px 12px 44px;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          font-size: 0.875rem;
        }

        .filter-dropdown {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #6b7280;
        }

        .filter-select {
          padding: 12px 16px;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          font-size: 0.875rem;
          min-width: 150px;
        }

        .sessions-content {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 32px;
        }

        .calendar-view {
          background: white;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }

        .calendar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          padding-bottom: 16px;
          border-bottom: 1px solid #e2e8f0;
        }

        .calendar-header h3 {
          font-size: 1.25rem;
          font-weight: 600;
          color: #1e293b;
        }

        .calendar-navigation {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .nav-button {
          background: none;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          padding: 8px;
          cursor: pointer;
          color: #6b7280;
          transition: all 0.2s ease;
        }

        .nav-button:hover {
          border-color: #3b82f6;
          color: #3b82f6;
        }

        .week-label {
          font-weight: 500;
          color: #374151;
          min-width: 200px;
          text-align: center;
        }

        .calendar-grid {
          display: grid;
          grid-template-columns: 80px repeat(7, 1fr);
          gap: 1px;
          background-color: #e2e8f0;
          border-radius: 8px;
          overflow: hidden;
        }

        .time-column {
          background: #f8fafc;
        }

        .time-header {
          height: 60px;
          background: #f1f5f9;
        }

        .time-slot {
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          color: #6b7280;
          background: #f8fafc;
        }

        .day-column {
          background: white;
        }

        .day-header {
          height: 60px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: #f9fafb;
          border-bottom: 1px solid #e2e8f0;
        }

        .day-header.today {
          background: #eff6ff;
          color: #1e40af;
        }

        .day-name {
          font-size: 0.75rem;
          font-weight: 500;
          text-transform: uppercase;
        }

        .day-number {
          font-size: 1.125rem;
          font-weight: 600;
        }

        .time-cell {
          height: 60px;
          position: relative;
          background: white;
          border-bottom: 1px solid #f1f5f9;
        }

        .mini-session {
          position: absolute;
          top: 2px;
          left: 2px;
          right: 2px;
          bottom: 2px;
          border-radius: 4px;
          padding: 4px 6px;
          font-size: 0.625rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .mini-session.status-upcoming {
          background-color: #dbeafe;
          border-left: 3px solid #3b82f6;
        }

        .mini-session.status-completed {
          background-color: #dcfce7;
          border-left: 3px solid #10b981;
        }

        .mini-session.status-cancelled {
          background-color: #fee2e2;
          border-left: 3px solid #ef4444;
        }

        .mini-subject {
          font-weight: 600;
          color: #1e293b;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .mini-partner {
          color: #6b7280;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .sessions-list {
          background: white;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          height: fit-content;
        }

        .sessions-list h3 {
          font-size: 1.25rem;
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 20px;
          padding-bottom: 16px;
          border-bottom: 1px solid #e2e8f0;
        }

        .sessions-grid {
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
          align-items: flex-start;
          transition: all 0.2s ease;
        }

        .session-card:hover {
          border-color: #3b82f6;
        }

        .session-info h4 {
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 4px;
        }

        .session-info > p {
          color: #64748b;
          font-size: 0.875rem;
          margin-bottom: 8px;
        }

        .session-meta {
          display: flex;
          flex-direction: column;
          gap: 4px;
          margin-bottom: 8px;
        }

        .session-meta span {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 0.75rem;
          color: #6b7280;
        }

        .session-notes {
          font-size: 0.75rem;
          color: #6b7280;
          font-style: italic;
        }

        .session-actions {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 8px;
        }

        .status-badge {
          padding: 2px 8px;
          border-radius: 12px;
          font-size: 0.625rem;
          font-weight: 600;
          text-transform: uppercase;
        }

        .status-upcoming {
          background-color: #dbeafe;
          color: #1e40af;
        }

        .status-completed {
          background-color: #dcfce7;
          color: #166534;
        }

        .status-cancelled {
          background-color: #fee2e2;
          color: #991b1b;
        }

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 20px;
        }

        .modal {
          background: white;
          border-radius: 16px;
          width: 100%;
          max-width: 500px;
          max-height: 90vh;
          overflow-y: auto;
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 24px 24px 0;
          margin-bottom: 24px;
        }

        .modal-header h2 {
          font-size: 1.5rem;
          font-weight: 600;
          color: #1e293b;
        }

        .close-button {
          background: none;
          border: none;
          color: #6b7280;
          cursor: pointer;
          padding: 4px;
          border-radius: 4px;
        }

        .close-button:hover {
          color: #374151;
          background-color: #f3f4f6;
        }

        .modal-content {
          padding: 0 24px;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 12px;
          padding: 24px;
          border-top: 1px solid #e2e8f0;
          margin-top: 24px;
        }

        @media (max-width: 768px) {
          .sessions-header {
            flex-direction: column;
            gap: 16px;
            align-items: flex-start;
          }

          .sessions-filters {
            flex-direction: column;
            gap: 16px;
          }

          .sessions-content {
            grid-template-columns: 1fr;
          }

          .calendar-grid {
            grid-template-columns: 60px repeat(7, 1fr);
          }

          .calendar-navigation {
            flex-direction: column;
            gap: 8px;
          }

          .form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Sessions;