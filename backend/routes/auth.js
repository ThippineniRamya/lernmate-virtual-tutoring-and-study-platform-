const express = require('express');
const User = require('../models/User');
const { requireAuth, getCurrentUser } = require('../middleware/auth');

const router = express.Router();

// Register new user
router.post('/register', async (req, res) => {
  try {
    const { email, password, name, role } = req.body;

    // Validation
    if (!email || !password || !name || !role) {
      return res.status(400).json({
        error: 'Missing required fields',
        message: 'Please provide email, password, name, and role'
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        error: 'Password too short',
        message: 'Password must be at least 6 characters long'
      });
    }

    if (!['student', 'tutor'].includes(role)) {
      return res.status(400).json({
        error: 'Invalid role',
        message: 'Role must be either "student" or "tutor"'
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({
        error: 'User already exists',
        message: 'An account with this email already exists'
      });
    }

    // Create new user
    const user = new User({
      email: email.toLowerCase(),
      password,
      name,
      role
    });

    await user.save();

    // Set session
    req.session.userId = user._id;
    req.session.userRole = user.role;

    res.status(201).json({
      message: 'User registered successfully',
      user: user.toPublicJSON()
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      error: 'Registration failed',
      message: 'An error occurred during registration'
    });
  }
});

// Login user
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        error: 'Missing credentials',
        message: 'Please provide email and password'
      });
    }

    // Find user
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(401).json({
        error: 'Invalid credentials',
        message: 'Email or password is incorrect'
      });
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        error: 'Invalid credentials',
        message: 'Email or password is incorrect'
      });
    }

    // Check if user is active
    if (!user.isActive) {
      return res.status(401).json({
        error: 'Account disabled',
        message: 'Your account has been disabled. Please contact support.'
      });
    }

    // Set session
    req.session.userId = user._id;
    req.session.userRole = user.role;

    res.json({
      message: 'Login successful',
      user: user.toPublicJSON()
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      error: 'Login failed',
      message: 'An error occurred during login'
    });
  }
});

// Logout user
router.post('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({
        error: 'Logout failed',
        message: 'An error occurred during logout'
      });
    }
    
    res.clearCookie('connect.sid');
    res.json({
      message: 'Logout successful'
    });
  });
});

// Get current user
router.get('/me', getCurrentUser, (req, res) => {
  if (!req.user) {
    return res.status(401).json({
      error: 'Not authenticated',
      message: 'No user session found'
    });
  }

  res.json({
    user: req.user.toPublicJSON()
  });
});

// Check authentication status
router.get('/check', (req, res) => {
  if (req.session.userId) {
    res.json({
      isAuthenticated: true,
      userId: req.session.userId,
      userRole: req.session.userRole
    });
  } else {
    res.json({
      isAuthenticated: false
    });
  }
});

// Update user profile
router.put('/profile', requireAuth, getCurrentUser, async (req, res) => {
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
      user: updatedUser.toPublicJSON()
    });

  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({
      error: 'Profile update failed',
      message: 'An error occurred while updating profile'
    });
  }
});

module.exports = router; 