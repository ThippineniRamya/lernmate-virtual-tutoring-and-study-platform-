const User = require('../models/User');

// Middleware to check if user is authenticated
const requireAuth = (req, res, next) => {
  if (!req.session.userId) {
    return res.status(401).json({ 
      error: 'Authentication required',
      message: 'Please log in to access this resource'
    });
  }
  next();
};

// Middleware to check if user is a tutor
const requireTutor = (req, res, next) => {
  if (!req.session.userId) {
    return res.status(401).json({ 
      error: 'Authentication required',
      message: 'Please log in to access this resource'
    });
  }
  
  if (req.session.userRole !== 'tutor') {
    return res.status(403).json({ 
      error: 'Access denied',
      message: 'This resource is only available to tutors'
    });
  }
  next();
};

// Middleware to check if user is a student
const requireStudent = (req, res, next) => {
  if (!req.session.userId) {
    return res.status(401).json({ 
      error: 'Authentication required',
      message: 'Please log in to access this resource'
    });
  }
  
  if (req.session.userRole !== 'student') {
    return res.status(403).json({ 
      error: 'Access denied',
      message: 'This resource is only available to students'
    });
  }
  next();
};

// Middleware to get current user data
const getCurrentUser = async (req, res, next) => {
  if (req.session.userId) {
    try {
      const user = await User.findById(req.session.userId).select('-password');
      if (user) {
        req.user = user;
      }
    } catch (error) {
      console.error('Error fetching current user:', error);
    }
  }
  next();
};

module.exports = {
  requireAuth,
  requireTutor,
  requireStudent,
  getCurrentUser
}; 