import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Star, 
  MapPin, 
  Clock, 
  DollarSign, 
  Search, 
  Filter,
  MessageCircle,
  Calendar,
  User,
  Edit3,
  Save,
  X
} from 'lucide-react';

const Profiles = () => {
  const { user, updateProfile } = useAuth();
  const [profiles, setProfiles] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSubject, setFilterSubject] = useState('');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState({
    bio: '',
    subjects: [],
    hourlyRate: '',
    experience: '',
    availability: '',
    education: ''
  });

  const subjects = [
    'Mathematics', 'Physics', 'Chemistry', 'Biology', 'English',
    'History', 'Computer Science', 'French', 'Spanish', 'Art'
  ];

  useEffect(() => {
    // Mock tutor profiles data
    const mockTutors = [
      {
        id: 1,
        name: 'Dr. Sarah Johnson',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
        role: 'tutor',
        subjects: ['Mathematics', 'Physics'],
        rating: 4.9,
        reviewCount: 127,
        hourlyRate: 45,
        experience: '5+ years',
        location: 'New York, NY',
        bio: 'PhD in Mathematics with 5 years of online tutoring experience. Specializing in calculus, algebra, and physics.',
        availability: 'Mon-Fri: 2PM-8PM',
        education: 'PhD Mathematics - MIT'
      },
      {
        id: 2,
        name: 'Prof. Michael Chen',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=michael',
        role: 'tutor',
        subjects: ['Chemistry', 'Biology'],
        rating: 4.8,
        reviewCount: 89,
        hourlyRate: 40,
        experience: '3+ years',
        location: 'Los Angeles, CA',
        bio: 'Chemistry professor with passion for making complex concepts simple and engaging for students.',
        availability: 'Tue-Thu: 6PM-10PM',
        education: 'MS Chemistry - UCLA'
      },
      {
        id: 3,
        name: 'Emma Rodriguez',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma',
        role: 'tutor',
        subjects: ['English', 'History'],
        rating: 4.7,
        reviewCount: 156,
        hourlyRate: 35,
        experience: '4+ years',
        location: 'Chicago, IL',
        bio: 'English Literature graduate with expertise in essay writing, grammar, and historical analysis.',
        availability: 'Mon-Wed-Fri: 4PM-9PM',
        education: 'BA English Literature - Northwestern'
      }
    ];

    if (user?.role === 'student') {
      setProfiles(mockTutors);
    } else {
      // Show student profiles for tutors
      const mockStudents = [
        {
          id: 1,
          name: 'Alex Rivera',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex',
          role: 'student',
          subjects: ['Mathematics', 'Physics'],
          grade: '12th Grade',
          goals: 'Preparing for college entrance exams',
          location: 'Boston, MA'
        }
      ];
      setProfiles(mockStudents);
    }

    // Set current user profile data
    setProfileData({
      bio: user?.bio || '',
      subjects: user?.subjects || [],
      hourlyRate: user?.hourlyRate || '',
      experience: user?.experience || '',
      availability: user?.availability || '',
      education: user?.education || ''
    });
  }, [user]);

  const filteredProfiles = profiles.filter(profile => {
    const matchesSearch = profile.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         profile.subjects.some(subject => 
                           subject.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesSubject = !filterSubject || profile.subjects.includes(filterSubject);
    return matchesSearch && matchesSubject;
  });

  const handleProfileUpdate = () => {
    updateProfile(profileData);
    setIsEditingProfile(false);
  };

  const toggleSubject = (subject) => {
    setProfileData(prev => ({
      ...prev,
      subjects: prev.subjects.includes(subject)
        ? prev.subjects.filter(s => s !== subject)
        : [...prev.subjects, subject]
    }));
  };

  const ProfileCard = ({ profile }) => (
    <div className="profile-card hover-lift">
      <div className="profile-header">
        <img src={profile.avatar} alt={profile.name} className="profile-avatar" />
        <div className="profile-info">
          <h3>{profile.name}</h3>
          {profile.role === 'tutor' ? (
            <div className="tutor-meta">
              <div className="rating">
                <Star size={16} fill="currentColor" />
                <span>{profile.rating}</span>
                <span className="review-count">({profile.reviewCount} reviews)</span>
              </div>
              <div className="rate">
                <DollarSign size={16} />
                <span>${profile.hourlyRate}/hour</span>
              </div>
            </div>
          ) : (
            <div className="student-meta">
              <span className="grade">{profile.grade}</span>
            </div>
          )}
        </div>
      </div>

      <div className="profile-content">
        <div className="subjects">
          {profile.subjects.map(subject => (
            <span key={subject} className="subject-tag">{subject}</span>
          ))}
        </div>

        <p className="profile-bio">
          {profile.bio || profile.goals}
        </p>

        <div className="profile-details">
          {profile.location && (
            <div className="detail">
              <MapPin size={14} />
              <span>{profile.location}</span>
            </div>
          )}
          {profile.experience && (
            <div className="detail">
              <Clock size={14} />
              <span>{profile.experience}</span>
            </div>
          )}
        </div>
      </div>

      <div className="profile-actions">
        <button className="btn btn-outline">
          <MessageCircle size={16} />
          Message
        </button>
        <button className="btn btn-primary">
          <Calendar size={16} />
          {user?.role === 'student' ? 'Book Session' : 'Schedule'}
        </button>
      </div>
    </div>
  );

  return (
    <div className="profiles">
      <div className="profiles-header">
        <div className="header-content">
          <h1>{user?.role === 'student' ? 'Find Tutors' : 'Find Students'}</h1>
          <p>Connect with amazing {user?.role === 'student' ? 'tutors' : 'students'} for your learning journey</p>
        </div>
        
        <button 
          onClick={() => setIsEditingProfile(true)}
          className="btn btn-secondary"
        >
          <Edit3 size={16} />
          Edit My Profile
        </button>
      </div>

      <div className="profiles-filters">
        <div className="search-bar">
          <Search size={20} />
          <input
            type="text"
            placeholder={`Search ${user?.role === 'student' ? 'tutors' : 'students'}...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-dropdown">
          <Filter size={16} />
          <select
            value={filterSubject}
            onChange={(e) => setFilterSubject(e.target.value)}
            className="filter-select"
          >
            <option value="">All Subjects</option>
            {subjects.map(subject => (
              <option key={subject} value={subject}>{subject}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="profiles-grid">
        {filteredProfiles.map(profile => (
          <ProfileCard key={profile.id} profile={profile} />
        ))}
      </div>

      {isEditingProfile && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h2>Edit Profile</h2>
              <button 
                onClick={() => setIsEditingProfile(false)}
                className="close-button"
              >
                <X size={20} />
              </button>
            </div>

            <div className="modal-content">
              <div className="form-group">
                <label className="form-label">Bio</label>
                <textarea
                  value={profileData.bio}
                  onChange={(e) => setProfileData(prev => ({ ...prev, bio: e.target.value }))}
                  className="form-input form-textarea"
                  placeholder="Tell others about yourself..."
                />
              </div>

              {user?.role === 'tutor' && (
                <>
                  <div className="form-group">
                    <label className="form-label">Hourly Rate ($)</label>
                    <input
                      type="number"
                      value={profileData.hourlyRate}
                      onChange={(e) => setProfileData(prev => ({ ...prev, hourlyRate: e.target.value }))}
                      className="form-input"
                      placeholder="35"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Experience</label>
                    <input
                      type="text"
                      value={profileData.experience}
                      onChange={(e) => setProfileData(prev => ({ ...prev, experience: e.target.value }))}
                      className="form-input"
                      placeholder="3+ years"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Education</label>
                    <input
                      type="text"
                      value={profileData.education}
                      onChange={(e) => setProfileData(prev => ({ ...prev, education: e.target.value }))}
                      className="form-input"
                      placeholder="BS Computer Science - MIT"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Availability</label>
                    <input
                      type="text"
                      value={profileData.availability}
                      onChange={(e) => setProfileData(prev => ({ ...prev, availability: e.target.value }))}
                      className="form-input"
                      placeholder="Mon-Fri: 2PM-8PM"
                    />
                  </div>
                </>
              )}

              <div className="form-group">
                <label className="form-label">Subjects</label>
                <div className="subjects-grid">
                  {subjects.map(subject => (
                    <label key={subject} className="subject-checkbox">
                      <input
                        type="checkbox"
                        checked={profileData.subjects.includes(subject)}
                        onChange={() => toggleSubject(subject)}
                      />
                      <span>{subject}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="modal-actions">
              <button 
                onClick={() => setIsEditingProfile(false)}
                className="btn btn-outline"
              >
                Cancel
              </button>
              <button 
                onClick={handleProfileUpdate}
                className="btn btn-primary"
              >
                <Save size={16} />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .profiles {
          max-width: 1200px;
          margin: 0 auto;
        }

        .profiles-header {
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

        .profiles-filters {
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

        .profiles-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 24px;
        }

        .profile-card {
          background: white;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
        }

        .profile-header {
          display: flex;
          gap: 16px;
          margin-bottom: 20px;
        }

        .profile-avatar {
          width: 60px;
          height: 60px;
          border-radius: 12px;
          object-fit: cover;
        }

        .profile-info h3 {
          font-size: 1.25rem;
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 8px;
        }

        .tutor-meta {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .rating {
          display: flex;
          align-items: center;
          gap: 4px;
          color: #f59e0b;
          font-size: 0.875rem;
        }

        .review-count {
          color: #6b7280;
          margin-left: 4px;
        }

        .rate {
          display: flex;
          align-items: center;
          gap: 4px;
          color: #10b981;
          font-size: 0.875rem;
          font-weight: 600;
        }

        .student-meta .grade {
          background-color: #eff6ff;
          color: #1e40af;
          padding: 2px 8px;
          border-radius: 12px;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .subjects {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 16px;
        }

        .subject-tag {
          background-color: #f1f5f9;
          color: #475569;
          padding: 4px 12px;
          border-radius: 16px;
          font-size: 0.75rem;
          font-weight: 500;
        }

        .profile-bio {
          color: #64748b;
          font-size: 0.875rem;
          line-height: 1.5;
          margin-bottom: 16px;
        }

        .profile-details {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 20px;
        }

        .detail {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #6b7280;
          font-size: 0.875rem;
        }

        .profile-actions {
          display: flex;
          gap: 12px;
        }

        .profile-actions .btn {
          flex: 1;
          justify-content: center;
          padding: 10px 16px;
          font-size: 0.875rem;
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
          max-width: 600px;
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

        .subjects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          gap: 12px;
        }

        .subject-checkbox {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .subject-checkbox:hover {
          border-color: #3b82f6;
          background-color: #f8fafc;
        }

        .subject-checkbox input {
          margin: 0;
        }

        .subject-checkbox span {
          font-size: 0.875rem;
          color: #374151;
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
          .profiles-header {
            flex-direction: column;
            gap: 16px;
            align-items: flex-start;
          }

          .profiles-filters {
            flex-direction: column;
            gap: 16px;
          }

          .filter-dropdown {
            width: 100%;
          }

          .filter-select {
            width: 100%;
          }

          .profile-actions {
            flex-direction: column;
          }

          .subjects-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Profiles;