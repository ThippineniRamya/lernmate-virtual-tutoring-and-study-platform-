import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  BookOpen, 
  Upload, 
  Download, 
  Search, 
  Filter,
  File,
  FileText,
  Video,
  Image,
  Plus,
  Eye,
  Star,
  Clock,
  User,
  X
} from 'lucide-react';

const Resources = () => {
  const { user } = useAuth();
  const [resources, setResources] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterType, setFilterType] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadData, setUploadData] = useState({
    title: '',
    description: '',
    category: '',
    type: 'document',
    file: null
  });

  const categories = [
    'Mathematics', 'Physics', 'Chemistry', 'Biology', 'English',
    'History', 'Computer Science', 'Languages', 'Arts', 'General'
  ];

  const resourceTypes = [
    { value: 'document', label: 'Document', icon: FileText },
    { value: 'video', label: 'Video', icon: Video },
    { value: 'image', label: 'Image', icon: Image },
    { value: 'other', label: 'Other', icon: File }
  ];

  useEffect(() => {
    // Mock resources data
    const mockResources = [
      {
        id: 1,
        title: 'Calculus Fundamentals Guide',
        description: 'Comprehensive guide covering basic calculus concepts, derivatives, and integrals.',
        category: 'Mathematics',
        type: 'document',
        uploadedBy: 'Dr. Sarah Johnson',
        uploadDate: '2025-01-10',
        fileSize: '2.5 MB',
        downloads: 156,
        rating: 4.8,
        thumbnail: 'https://images.pexels.com/photos/5428836/pexels-photo-5428836.jpeg?auto=compress&cs=tinysrgb&w=300'
      },
      {
        id: 2,
        title: 'Physics Lab Experiments',
        description: 'Collection of physics laboratory experiments with detailed procedures and safety guidelines.',
        category: 'Physics',
        type: 'document',
        uploadedBy: 'Prof. Michael Chen',
        uploadDate: '2025-01-08',
        fileSize: '4.1 MB',
        downloads: 89,
        rating: 4.7,
        thumbnail: 'https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg?auto=compress&cs=tinysrgb&w=300'
      },
      {
        id: 3,
        title: 'Organic Chemistry Reactions',
        description: 'Visual guide to common organic chemistry reactions with mechanisms and examples.',
        category: 'Chemistry',
        type: 'image',
        uploadedBy: 'Dr. Emily Davis',
        uploadDate: '2025-01-05',
        fileSize: '1.8 MB',
        downloads: 203,
        rating: 4.9,
        thumbnail: 'https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=300'
      },
      {
        id: 4,
        title: 'Introduction to Programming',
        description: 'Video series covering programming basics, variables, loops, and functions.',
        category: 'Computer Science',
        type: 'video',
        uploadedBy: 'Alex Rodriguez',
        uploadDate: '2025-01-12',
        fileSize: '125 MB',
        downloads: 67,
        rating: 4.6,
        thumbnail: 'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=300'
      },
      {
        id: 5,
        title: 'English Grammar Rules',
        description: 'Quick reference guide for essential English grammar rules and common mistakes.',
        category: 'English',
        type: 'document',
        uploadedBy: 'Emma Rodriguez',
        uploadDate: '2025-01-07',
        fileSize: '1.2 MB',
        downloads: 134,
        rating: 4.5,
        thumbnail: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=300'
      }
    ];

    setResources(mockResources);
  }, []);

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.uploadedBy.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !filterCategory || resource.category === filterCategory;
    const matchesType = !filterType || resource.type === filterType;
    return matchesSearch && matchesCategory && matchesType;
  });

  const handleUpload = () => {
    const newResource = {
      id: Date.now(),
      ...uploadData,
      uploadedBy: user.name,
      uploadDate: new Date().toISOString().split('T')[0],
      fileSize: uploadData.file ? `${(uploadData.file.size / 1024 / 1024).toFixed(1)} MB` : '0 MB',
      downloads: 0,
      rating: 0,
      thumbnail: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=300'
    };

    setResources(prev => [newResource, ...prev]);
    setShowUploadModal(false);
    setUploadData({
      title: '',
      description: '',
      category: '',
      type: 'document',
      file: null
    });
  };

  const getTypeIcon = (type) => {
    const typeObj = resourceTypes.find(t => t.value === type);
    return typeObj ? typeObj.icon : File;
  };

  const ResourceCard = ({ resource }) => {
    const TypeIcon = getTypeIcon(resource.type);
    
    return (
      <div className="resource-card hover-lift">
        <div className="resource-thumbnail">
          <img src={resource.thumbnail} alt={resource.title} />
          <div className="resource-type">
            <TypeIcon size={16} />
          </div>
        </div>

        <div className="resource-content">
          <h3>{resource.title}</h3>
          <p className="resource-description">{resource.description}</p>
          
          <div className="resource-meta">
            <span className="resource-category">{resource.category}</span>
            <div className="resource-rating">
              <Star size={14} fill="currentColor" />
              <span>{resource.rating || 'New'}</span>
            </div>
          </div>

          <div className="resource-stats">
            <div className="stat">
              <User size={14} />
              <span>{resource.uploadedBy}</span>
            </div>
            <div className="stat">
              <Clock size={14} />
              <span>{new Date(resource.uploadDate).toLocaleDateString()}</span>
            </div>
            <div className="stat">
              <Download size={14} />
              <span>{resource.downloads} downloads</span>
            </div>
          </div>
        </div>

        <div className="resource-actions">
          <button className="btn btn-outline btn-sm">
            <Eye size={14} />
            Preview
          </button>
          <button className="btn btn-primary btn-sm">
            <Download size={14} />
            Download
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="resources">
      <div className="resources-header">
        <div className="header-content">
          <h1>Resource Library</h1>
          <p>Access and share educational materials and study resources</p>
        </div>
        
        <button 
          onClick={() => setShowUploadModal(true)}
          className="btn btn-primary"
        >
          <Plus size={16} />
          Upload Resource
        </button>
      </div>

      <div className="resources-filters">
        <div className="search-bar">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search resources..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-group">
          <div className="filter-dropdown">
            <Filter size={16} />
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="filter-select"
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          <div className="filter-dropdown">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="filter-select"
            >
              <option value="">All Types</option>
              {resourceTypes.map(type => (
                <option key={type.value} value={type.value}>{type.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="resources-stats">
        <div className="stat-card">
          <BookOpen size={24} />
          <div>
            <h3>{resources.length}</h3>
            <p>Total Resources</p>
          </div>
        </div>
        <div className="stat-card">
          <Download size={24} />
          <div>
            <h3>{resources.reduce((sum, r) => sum + r.downloads, 0)}</h3>
            <p>Total Downloads</p>
          </div>
        </div>
        <div className="stat-card">
          <Star size={24} />
          <div>
            <h3>{(resources.reduce((sum, r) => sum + (r.rating || 0), 0) / resources.length).toFixed(1)}</h3>
            <p>Average Rating</p>
          </div>
        </div>
      </div>

      <div className="resources-grid">
        {filteredResources.map(resource => (
          <ResourceCard key={resource.id} resource={resource} />
        ))}
      </div>

      {showUploadModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h2>Upload Resource</h2>
              <button 
                onClick={() => setShowUploadModal(false)}
                className="close-button"
              >
                <X size={20} />
              </button>
            </div>

            <div className="modal-content">
              <div className="form-group">
                <label className="form-label">Title</label>
                <input
                  type="text"
                  value={uploadData.title}
                  onChange={(e) => setUploadData(prev => ({ ...prev, title: e.target.value }))}
                  className="form-input"
                  placeholder="Resource title..."
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  value={uploadData.description}
                  onChange={(e) => setUploadData(prev => ({ ...prev, description: e.target.value }))}
                  className="form-input form-textarea"
                  placeholder="Describe your resource..."
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select
                    value={uploadData.category}
                    onChange={(e) => setUploadData(prev => ({ ...prev, category: e.target.value }))}
                    className="form-input"
                    required
                  >
                    <option value="">Select Category</option>
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Type</label>
                  <select
                    value={uploadData.type}
                    onChange={(e) => setUploadData(prev => ({ ...prev, type: e.target.value }))}
                    className="form-input"
                  >
                    {resourceTypes.map(type => (
                      <option key={type.value} value={type.value}>{type.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">File</label>
                <div className="file-upload">
                  <input
                    type="file"
                    onChange={(e) => setUploadData(prev => ({ ...prev, file: e.target.files[0] }))}
                    className="file-input"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload" className="file-label">
                    <Upload size={20} />
                    <span>{uploadData.file ? uploadData.file.name : 'Choose file or drag here'}</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="modal-actions">
              <button 
                onClick={() => setShowUploadModal(false)}
                className="btn btn-outline"
              >
                Cancel
              </button>
              <button 
                onClick={handleUpload}
                className="btn btn-primary"
                disabled={!uploadData.title || !uploadData.description || !uploadData.category}
              >
                <Upload size={16} />
                Upload Resource
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .resources {
          max-width: 1200px;
          margin: 0 auto;
        }

        .resources-header {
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

        .resources-filters {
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

        .filter-group {
          display: flex;
          gap: 16px;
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
          min-width: 130px;
        }

        .resources-stats {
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

        .stat-card svg {
          color: #3b82f6;
        }

        .stat-card h3 {
          font-size: 1.75rem;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 4px;
        }

        .stat-card p {
          color: #64748b;
          font-size: 0.875rem;
        }

        .resources-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 24px;
        }

        .resource-card {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
        }

        .resource-thumbnail {
          position: relative;
          height: 180px;
          overflow: hidden;
        }

        .resource-thumbnail img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .resource-type {
          position: absolute;
          top: 12px;
          right: 12px;
          background: rgba(255, 255, 255, 0.9);
          border-radius: 50%;
          padding: 8px;
          color: #374151;
        }

        .resource-content {
          padding: 20px;
        }

        .resource-content h3 {
          font-size: 1.125rem;
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 8px;
          line-height: 1.4;
        }

        .resource-description {
          color: #64748b;
          font-size: 0.875rem;
          line-height: 1.5;
          margin-bottom: 16px;
        }

        .resource-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }

        .resource-category {
          background-color: #f1f5f9;
          color: #475569;
          padding: 4px 12px;
          border-radius: 16px;
          font-size: 0.75rem;
          font-weight: 500;
        }

        .resource-rating {
          display: flex;
          align-items: center;
          gap: 4px;
          color: #f59e0b;
          font-size: 0.875rem;
          font-weight: 500;
        }

        .resource-stats {
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin-bottom: 16px;
        }

        .stat {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #6b7280;
          font-size: 0.75rem;
        }

        .resource-actions {
          display: flex;
          gap: 8px;
          padding-top: 16px;
          border-top: 1px solid #f1f5f9;
        }

        .resource-actions .btn {
          flex: 1;
          justify-content: center;
          padding: 8px 12px;
          font-size: 0.75rem;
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

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .file-upload {
          position: relative;
        }

        .file-input {
          position: absolute;
          opacity: 0;
          width: 100%;
          height: 100%;
          cursor: pointer;
        }

        .file-label {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 40px 20px;
          border: 2px dashed #d1d5db;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
          color: #6b7280;
        }

        .file-label:hover {
          border-color: #3b82f6;
          color: #3b82f6;
          background-color: #f8fafc;
        }

        .file-label span {
          margin-top: 8px;
          font-size: 0.875rem;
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
          .resources-header {
            flex-direction: column;
            gap: 16px;
            align-items: flex-start;
          }

          .resources-filters {
            flex-direction: column;
            gap: 16px;
          }

          .filter-group {
            width: 100%;
            flex-direction: column;
            gap: 12px;
          }

          .filter-select {
            width: 100%;
          }

          .resources-grid {
            grid-template-columns: 1fr;
          }

          .form-row {
            grid-template-columns: 1fr;
          }

          .resource-actions {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
};

export default Resources;