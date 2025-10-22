const express = require('express');
const Session = require('../models/Session');
const User = require('../models/User');
const { requireAuth, requireStudent, requireTutor, getCurrentUser } = require('../middleware/auth');

const router = express.Router();

// Create a new session
router.post('/', requireAuth, async (req, res) => {
  try {
    const { tutorId, subject, title, description, startTime, endTime, price } = req.body;
    const studentId = req.session.userId;

    // Validation
    if (!tutorId || !subject || !title || !startTime || !endTime || !price) {
      return res.status(400).json({
        error: 'Missing required fields',
        message: 'Please provide all required session details'
      });
    }

    // Check if tutor exists and is active
    const tutor = await User.findById(tutorId);
    if (!tutor || !tutor.isActive || tutor.role !== 'tutor') {
      return res.status(404).json({
        error: 'Tutor not found',
        message: 'The selected tutor is not available'
      });
    }

    // Check if student is trying to book with themselves
    if (studentId === tutorId) {
      return res.status(400).json({
        error: 'Invalid booking',
        message: 'You cannot book a session with yourself'
      });
    }

    // Check for time conflicts
    const conflictingSession = await Session.findOne({
      tutor: tutorId,
      status: { $in: ['scheduled', 'in-progress'] },
      $or: [
        {
          startTime: { $lt: new Date(endTime) },
          endTime: { $gt: new Date(startTime) }
        }
      ]
    });

    if (conflictingSession) {
      return res.status(400).json({
        error: 'Time conflict',
        message: 'The tutor is not available at the selected time'
      });
    }

    // Create session
    const session = new Session({
      student: studentId,
      tutor: tutorId,
      subject,
      title,
      description,
      startTime: new Date(startTime),
      endTime: new Date(endTime),
      price
    });

    await session.save();

    // Populate user details
    await session.populate('student', 'name email avatar');
    await session.populate('tutor', 'name email avatar hourlyRate');

    res.status(201).json({
      message: 'Session created successfully',
      session
    });

  } catch (error) {
    console.error('Create session error:', error);
    res.status(500).json({
      error: 'Failed to create session',
      message: 'An error occurred while creating the session'
    });
  }
});

// Get user's sessions
router.get('/my-sessions', requireAuth, async (req, res) => {
  try {
    const userId = req.session.userId;
    const userRole = req.session.userRole;

    let query = {};
    
    if (userRole === 'student') {
      query.student = userId;
    } else if (userRole === 'tutor') {
      query.tutor = userId;
    }

    const sessions = await Session.find(query)
      .populate('student', 'name email avatar')
      .populate('tutor', 'name email avatar hourlyRate')
      .sort({ startTime: -1 });

    res.json({
      sessions,
      count: sessions.length
    });

  } catch (error) {
    console.error('Get sessions error:', error);
    res.status(500).json({
      error: 'Failed to fetch sessions',
      message: 'An error occurred while fetching sessions'
    });
  }
});

// Get session by ID
router.get('/:id', requireAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.session.userId;

    const session = await Session.findById(id)
      .populate('student', 'name email avatar')
      .populate('tutor', 'name email avatar hourlyRate');

    if (!session) {
      return res.status(404).json({
        error: 'Session not found',
        message: 'The requested session does not exist'
      });
    }

    // Check if user has access to this session
    if (session.student._id.toString() !== userId && session.tutor._id.toString() !== userId) {
      return res.status(403).json({
        error: 'Access denied',
        message: 'You do not have permission to view this session'
      });
    }

    res.json({
      session
    });

  } catch (error) {
    console.error('Get session error:', error);
    res.status(500).json({
      error: 'Failed to fetch session',
      message: 'An error occurred while fetching the session'
    });
  }
});

// Update session status
router.patch('/:id/status', requireAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const { status, meetingLink, notes } = req.body;
    const userId = req.session.userId;

    const session = await Session.findById(id);

    if (!session) {
      return res.status(404).json({
        error: 'Session not found',
        message: 'The requested session does not exist'
      });
    }

    // Check if user has permission to update this session
    if (session.student.toString() !== userId && session.tutor.toString() !== userId) {
      return res.status(403).json({
        error: 'Access denied',
        message: 'You do not have permission to update this session'
      });
    }

    // Validate status transition
    const validTransitions = {
      'scheduled': ['in-progress', 'cancelled'],
      'in-progress': ['completed'],
      'completed': [],
      'cancelled': []
    };

    if (!validTransitions[session.status].includes(status)) {
      return res.status(400).json({
        error: 'Invalid status transition',
        message: `Cannot change status from ${session.status} to ${status}`
      });
    }

    // Update session
    const updateData = { status };
    if (meetingLink !== undefined) updateData.meetingLink = meetingLink;
    if (notes !== undefined) updateData.notes = notes;

    const updatedSession = await Session.findByIdAndUpdate(
      id,
      updateData,
      { new: true }
    ).populate('student', 'name email avatar')
     .populate('tutor', 'name email avatar hourlyRate');

    res.json({
      message: 'Session updated successfully',
      session: updatedSession
    });

  } catch (error) {
    console.error('Update session error:', error);
    res.status(500).json({
      error: 'Failed to update session',
      message: 'An error occurred while updating the session'
    });
  }
});

// Add rating and review to completed session
router.post('/:id/review', requireAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const { rating, review } = req.body;
    const userId = req.session.userId;

    // Validation
    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({
        error: 'Invalid rating',
        message: 'Rating must be between 1 and 5'
      });
    }

    const session = await Session.findById(id);

    if (!session) {
      return res.status(404).json({
        error: 'Session not found',
        message: 'The requested session does not exist'
      });
    }

    // Check if user is the student who attended this session
    if (session.student.toString() !== userId) {
      return res.status(403).json({
        error: 'Access denied',
        message: 'Only the student can review this session'
      });
    }

    // Check if session is completed
    if (session.status !== 'completed') {
      return res.status(400).json({
        error: 'Cannot review',
        message: 'You can only review completed sessions'
      });
    }

    // Check if already reviewed
    if (session.rating > 0) {
      return res.status(400).json({
        error: 'Already reviewed',
        message: 'This session has already been reviewed'
      });
    }

    // Update session with review
    const updatedSession = await Session.findByIdAndUpdate(
      id,
      { rating, review },
      { new: true }
    ).populate('student', 'name email avatar')
     .populate('tutor', 'name email avatar hourlyRate');

    // Update tutor's average rating
    const tutorSessions = await Session.find({
      tutor: session.tutor,
      status: 'completed',
      rating: { $gt: 0 }
    });

    const totalRating = tutorSessions.reduce((sum, s) => sum + s.rating, 0);
    const averageRating = totalRating / tutorSessions.length;

    await User.findByIdAndUpdate(session.tutor, {
      rating: averageRating,
      reviewCount: tutorSessions.length
    });

    res.json({
      message: 'Review submitted successfully',
      session: updatedSession
    });

  } catch (error) {
    console.error('Add review error:', error);
    res.status(500).json({
      error: 'Failed to submit review',
      message: 'An error occurred while submitting the review'
    });
  }
});

// Cancel session
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.session.userId;

    const session = await Session.findById(id);

    if (!session) {
      return res.status(404).json({
        error: 'Session not found',
        message: 'The requested session does not exist'
      });
    }

    // Check if user has permission to cancel this session
    if (session.student.toString() !== userId && session.tutor.toString() !== userId) {
      return res.status(403).json({
        error: 'Access denied',
        message: 'You do not have permission to cancel this session'
      });
    }

    // Check if session can be cancelled
    if (session.status !== 'scheduled') {
      return res.status(400).json({
        error: 'Cannot cancel',
        message: 'Only scheduled sessions can be cancelled'
      });
    }

    // Cancel session
    await Session.findByIdAndUpdate(id, { status: 'cancelled' });

    res.json({
      message: 'Session cancelled successfully'
    });

  } catch (error) {
    console.error('Cancel session error:', error);
    res.status(500).json({
      error: 'Failed to cancel session',
      message: 'An error occurred while cancelling the session'
    });
  }
});

// Get upcoming sessions
router.get('/upcoming/list', requireAuth, async (req, res) => {
  try {
    const userId = req.session.userId;
    const userRole = req.session.userRole;

    let query = {
      status: { $in: ['scheduled', 'in-progress'] },
      startTime: { $gte: new Date() }
    };
    
    if (userRole === 'student') {
      query.student = userId;
    } else if (userRole === 'tutor') {
      query.tutor = userId;
    }

    const sessions = await Session.find(query)
      .populate('student', 'name email avatar')
      .populate('tutor', 'name email avatar hourlyRate')
      .sort({ startTime: 1 })
      .limit(10);

    res.json({
      sessions,
      count: sessions.length
    });

  } catch (error) {
    console.error('Get upcoming sessions error:', error);
    res.status(500).json({
      error: 'Failed to fetch upcoming sessions',
      message: 'An error occurred while fetching upcoming sessions'
    });
  }
});

module.exports = router; 