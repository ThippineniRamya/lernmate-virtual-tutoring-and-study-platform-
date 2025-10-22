const express = require('express');
const User = require('../models/User');
const { requireAuth, getCurrentUser } = require('../middleware/auth');

const router = express.Router();

// Get all profiles (filtered by role)
router.get('/', requireAuth, async (req, res) => {
  try {
    const { search, subject, role } = req.query;
    const currentUserRole = req.session.userRole;

    // Build query
    let query = { isActive: true };

    // Filter by role (students see tutors, tutors see students)
    if (currentUserRole === 'student') {
      query.role = 'tutor';
    } else if (currentUserRole === 'tutor') {
      query.role = 'student';
    }

    // Filter by specific role if provided
    if (role && ['student', 'tutor'].includes(role)) {
      query.role = role;
    }

    // Search by name or subjects
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { subjects: { $in: [new RegExp(search, 'i')] } },
        { bio: { $regex: search, $options: 'i' } }
      ];
    }

    // Filter by subject
    if (subject) {
      query.subjects = subject;
    }

    const profiles = await User.find(query)
      .select('-password -__v')
      .sort({ rating: -1, reviewCount: -1 });

    res.json({
      profiles,
      count: profiles.length
    });

  } catch (error) {
    console.error('Get profiles error:', error);
    res.status(500).json({
      error: 'Failed to fetch profiles',
      message: 'An error occurred while fetching profiles'
    });
  }
});

// Get profile by ID
router.get('/:id', requireAuth, async (req, res) => {
  try {
    const { id } = req.params;

    const profile = await User.findById(id)
      .select('-password -__v');

    if (!profile) {
      return res.status(404).json({
        error: 'Profile not found',
        message: 'The requested profile does not exist'
      });
    }

    if (!profile.isActive) {
      return res.status(404).json({
        error: 'Profile not found',
        message: 'The requested profile is not available'
      });
    }

    res.json({
      profile: profile.toPublicJSON()
    });

  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      error: 'Failed to fetch profile',
      message: 'An error occurred while fetching the profile'
    });
  }
});

// Get current user's profile
router.get('/me/profile', requireAuth, getCurrentUser, (req, res) => {
  res.json({
    profile: req.user.toPublicJSON()
  });
});

// Update current user's profile
router.put('/me/profile', requireAuth, getCurrentUser, async (req, res) => {
  try {
    const { bio, subjects, hourlyRate, experience, education, availability, grade, goals, location } = req.body;

    const updateData = {};
    
    if (bio !== undefined) updateData.bio = bio;
    if (subjects !== undefined) updateData.subjects = subjects;
    if (hourlyRate !== undefined) updateData.hourlyRate = hourlyRate;
    if (experience !== undefined) updateData.experience = experience;
    if (education !== undefined) updateData.education = education;
    if (availability !== undefined) updateData.availability = availability;
    if (grade !== undefined) updateData.grade = grade;
    if (goals !== undefined) updateData.goals = goals;
    if (location !== undefined) updateData.location = location;

    const updatedUser = await User.findByIdAndUpdate(
      req.session.userId,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');

    res.json({
      message: 'Profile updated successfully',
      profile: updatedUser.toPublicJSON()
    });

  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({
      error: 'Profile update failed',
      message: 'An error occurred while updating profile'
    });
  }
});

// Get available subjects
router.get('/subjects/list', (req, res) => {
  const subjects = [
    'Mathematics', 'Physics', 'Chemistry', 'Biology', 'English',
    'History', 'Computer Science', 'French', 'Spanish', 'Art'
  ];

  res.json({
    subjects
  });
});

// Search profiles with advanced filters
router.get('/search/advanced', requireAuth, async (req, res) => {
  try {
    const { 
      search, 
      subjects, 
      minRating, 
      maxPrice, 
      location,
      experience,
      availability 
    } = req.query;

    const currentUserRole = req.session.userRole;

    // Build query
    let query = { isActive: true };

    // Filter by role
    if (currentUserRole === 'student') {
      query.role = 'tutor';
    } else if (currentUserRole === 'tutor') {
      query.role = 'student';
    }

    // Search term
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { bio: { $regex: search, $options: 'i' } },
        { education: { $regex: search, $options: 'i' } }
      ];
    }

    // Filter by subjects
    if (subjects) {
      const subjectArray = Array.isArray(subjects) ? subjects : [subjects];
      query.subjects = { $in: subjectArray };
    }

    // Filter by minimum rating
    if (minRating) {
      query.rating = { $gte: parseFloat(minRating) };
    }

    // Filter by maximum price (for tutors)
    if (maxPrice && currentUserRole === 'student') {
      query.hourlyRate = { $lte: parseFloat(maxPrice) };
    }

    // Filter by location
    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    // Filter by experience
    if (experience) {
      query.experience = { $regex: experience, $options: 'i' };
    }

    // Filter by availability
    if (availability) {
      query.availability = { $regex: availability, $options: 'i' };
    }

    const profiles = await User.find(query)
      .select('-password -__v')
      .sort({ rating: -1, reviewCount: -1 });

    res.json({
      profiles,
      count: profiles.length,
      filters: {
        search,
        subjects: subjects ? (Array.isArray(subjects) ? subjects : [subjects]) : null,
        minRating: minRating ? parseFloat(minRating) : null,
        maxPrice: maxPrice ? parseFloat(maxPrice) : null,
        location,
        experience,
        availability
      }
    });

  } catch (error) {
    console.error('Advanced search error:', error);
    res.status(500).json({
      error: 'Search failed',
      message: 'An error occurred while searching profiles'
    });
  }
});

module.exports = router; 