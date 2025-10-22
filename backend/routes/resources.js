const express = require('express');
const Resource = require('../models/Resource');
const { requireAuth, requireTutor, getCurrentUser } = require('../middleware/auth');

const router = express.Router();

// Get all resources
router.get('/', async (req, res) => {
  try {
    const { search, subject, type, difficulty, grade } = req.query;

    // Build query
    let query = { isPublic: true, isApproved: true };

    // Search by title, description, or tags
    if (search) {
      query.$text = { $search: search };
    }

    // Filter by subject
    if (subject) {
      query.subject = subject;
    }

    // Filter by type
    if (type) {
      query.type = type;
    }

    // Filter by difficulty
    if (difficulty) {
      query.difficulty = difficulty;
    }

    // Filter by grade
    if (grade) {
      query.grade = grade;
    }

    const resources = await Resource.find(query)
      .populate('uploadedBy', 'name avatar')
      .sort({ rating: -1, downloads: -1, createdAt: -1 });

    res.json({
      resources,
      count: resources.length
    });

  } catch (error) {
    console.error('Get resources error:', error);
    res.status(500).json({
      error: 'Failed to fetch resources',
      message: 'An error occurred while fetching resources'
    });
  }
});

// Get resource by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const resource = await Resource.findById(id)
      .populate('uploadedBy', 'name avatar');

    if (!resource) {
      return res.status(404).json({
        error: 'Resource not found',
        message: 'The requested resource does not exist'
      });
    }

    if (!resource.isPublic) {
      return res.status(404).json({
        error: 'Resource not found',
        message: 'The requested resource is not available'
      });
    }

    // Increment view count
    await Resource.findByIdAndUpdate(id, { $inc: { views: 1 } });

    res.json({
      resource
    });

  } catch (error) {
    console.error('Get resource error:', error);
    res.status(500).json({
      error: 'Failed to fetch resource',
      message: 'An error occurred while fetching the resource'
    });
  }
});

// Create new resource (tutors only)
router.post('/', requireAuth, requireTutor, async (req, res) => {
  try {
    const { title, description, type, subject, grade, difficulty, url, tags } = req.body;
    const uploadedBy = req.session.userId;

    // Validation
    if (!title || !description || !type || !subject) {
      return res.status(400).json({
        error: 'Missing required fields',
        message: 'Please provide title, description, type, and subject'
      });
    }

    // Validate type
    const validTypes = ['document', 'video', 'link', 'quiz', 'assignment'];
    if (!validTypes.includes(type)) {
      return res.status(400).json({
        error: 'Invalid type',
        message: 'Type must be one of: document, video, link, quiz, assignment'
      });
    }

    // Validate subject
    const validSubjects = [
      'Mathematics', 'Physics', 'Chemistry', 'Biology', 'English',
      'History', 'Computer Science', 'French', 'Spanish', 'Art'
    ];
    if (!validSubjects.includes(subject)) {
      return res.status(400).json({
        error: 'Invalid subject',
        message: 'Please select a valid subject'
      });
    }

    // Create resource
    const resource = new Resource({
      title,
      description,
      type,
      subject,
      grade: grade || '',
      difficulty: difficulty || 'intermediate',
      url: url || '',
      uploadedBy,
      tags: tags || []
    });

    await resource.save();
    await resource.populate('uploadedBy', 'name avatar');

    res.status(201).json({
      message: 'Resource created successfully',
      resource
    });

  } catch (error) {
    console.error('Create resource error:', error);
    res.status(500).json({
      error: 'Failed to create resource',
      message: 'An error occurred while creating the resource'
    });
  }
});

// Update resource (owner only)
router.put('/:id', requireAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.session.userId;
    const { title, description, type, subject, grade, difficulty, url, tags } = req.body;

    const resource = await Resource.findById(id);

    if (!resource) {
      return res.status(404).json({
        error: 'Resource not found',
        message: 'The requested resource does not exist'
      });
    }

    // Check if user owns this resource
    if (resource.uploadedBy.toString() !== userId) {
      return res.status(403).json({
        error: 'Access denied',
        message: 'You can only edit your own resources'
      });
    }

    // Update resource
    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (type !== undefined) updateData.type = type;
    if (subject !== undefined) updateData.subject = subject;
    if (grade !== undefined) updateData.grade = grade;
    if (difficulty !== undefined) updateData.difficulty = difficulty;
    if (url !== undefined) updateData.url = url;
    if (tags !== undefined) updateData.tags = tags;

    const updatedResource = await Resource.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).populate('uploadedBy', 'name avatar');

    res.json({
      message: 'Resource updated successfully',
      resource: updatedResource
    });

  } catch (error) {
    console.error('Update resource error:', error);
    res.status(500).json({
      error: 'Failed to update resource',
      message: 'An error occurred while updating the resource'
    });
  }
});

// Delete resource (owner only)
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.session.userId;

    const resource = await Resource.findById(id);

    if (!resource) {
      return res.status(404).json({
        error: 'Resource not found',
        message: 'The requested resource does not exist'
      });
    }

    // Check if user owns this resource
    if (resource.uploadedBy.toString() !== userId) {
      return res.status(403).json({
        error: 'Access denied',
        message: 'You can only delete your own resources'
      });
    }

    await Resource.findByIdAndDelete(id);

    res.json({
      message: 'Resource deleted successfully'
    });

  } catch (error) {
    console.error('Delete resource error:', error);
    res.status(500).json({
      error: 'Failed to delete resource',
      message: 'An error occurred while deleting the resource'
    });
  }
});

// Get user's resources
router.get('/my-resources/list', requireAuth, async (req, res) => {
  try {
    const userId = req.session.userId;

    const resources = await Resource.find({ uploadedBy: userId })
      .populate('uploadedBy', 'name avatar')
      .sort({ createdAt: -1 });

    res.json({
      resources,
      count: resources.length
    });

  } catch (error) {
    console.error('Get user resources error:', error);
    res.status(500).json({
      error: 'Failed to fetch resources',
      message: 'An error occurred while fetching your resources'
    });
  }
});

// Add rating to resource
router.post('/:id/rate', requireAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const { rating } = req.body;
    const userId = req.session.userId;

    // Validation
    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({
        error: 'Invalid rating',
        message: 'Rating must be between 1 and 5'
      });
    }

    const resource = await Resource.findById(id);

    if (!resource) {
      return res.status(404).json({
        error: 'Resource not found',
        message: 'The requested resource does not exist'
      });
    }

    if (!resource.isPublic) {
      return res.status(404).json({
        error: 'Resource not found',
        message: 'The requested resource is not available'
      });
    }

    // For simplicity, we'll just update the average rating
    // In a real app, you'd want to store individual ratings
    const newRating = (resource.rating * resource.reviewCount + rating) / (resource.reviewCount + 1);
    
    await Resource.findByIdAndUpdate(id, {
      rating: newRating,
      reviewCount: resource.reviewCount + 1
    });

    res.json({
      message: 'Rating submitted successfully'
    });

  } catch (error) {
    console.error('Rate resource error:', error);
    res.status(500).json({
      error: 'Failed to submit rating',
      message: 'An error occurred while submitting the rating'
    });
  }
});

// Download resource (increment download count)
router.post('/:id/download', requireAuth, async (req, res) => {
  try {
    const { id } = req.params;

    const resource = await Resource.findById(id);

    if (!resource) {
      return res.status(404).json({
        error: 'Resource not found',
        message: 'The requested resource does not exist'
      });
    }

    if (!resource.isPublic) {
      return res.status(404).json({
        error: 'Resource not found',
        message: 'The requested resource is not available'
      });
    }

    // Increment download count
    await Resource.findByIdAndUpdate(id, { $inc: { downloads: 1 } });

    res.json({
      message: 'Download recorded successfully',
      downloadUrl: resource.url || resource.filePath
    });

  } catch (error) {
    console.error('Download resource error:', error);
    res.status(500).json({
      error: 'Failed to record download',
      message: 'An error occurred while recording the download'
    });
  }
});

// Get resource statistics
router.get('/stats/overview', async (req, res) => {
  try {
    const totalResources = await Resource.countDocuments({ isPublic: true, isApproved: true });
    const totalDownloads = await Resource.aggregate([
      { $match: { isPublic: true, isApproved: true } },
      { $group: { _id: null, total: { $sum: '$downloads' } } }
    ]);
    const totalViews = await Resource.aggregate([
      { $match: { isPublic: true, isApproved: true } },
      { $group: { _id: null, total: { $sum: '$views' } } }
    ]);

    const subjectStats = await Resource.aggregate([
      { $match: { isPublic: true, isApproved: true } },
      { $group: { _id: '$subject', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    const typeStats = await Resource.aggregate([
      { $match: { isPublic: true, isApproved: true } },
      { $group: { _id: '$type', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    res.json({
      totalResources,
      totalDownloads: totalDownloads[0]?.total || 0,
      totalViews: totalViews[0]?.total || 0,
      subjectStats,
      typeStats
    });

  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({
      error: 'Failed to fetch statistics',
      message: 'An error occurred while fetching statistics'
    });
  }
});

module.exports = router; 