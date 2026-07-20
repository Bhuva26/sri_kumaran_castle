const express = require('express');
const { body } = require('express-validator');
const Review = require('../models/Review');
const { protect, authorize, authorizeReviewAccess } = require('../middleware/auth');
const {
  sendSuccess,
  sendError,
  handleValidationErrors,
  getPagination,
  getSort,
  buildPaginationMeta
} = require('../utils');

const router = express.Router();

// @route   GET /api/reviews
// @desc    Get all reviews (with filtering)
// @access  Public
router.get('/', async (req, res) => {
  try {
    const {
      room,
      rating,
      sentiment,
      status = 'approved'
    } = req.query;

    // Build query
    const query = {};

    if (room) {
      query.room = room;
    }

    if (rating) {
      query['rating.overall'] = parseInt(rating);
    }

    if (sentiment) {
      query['sentiment.label'] = sentiment;
    }

    query['moderation.status'] = status;

    const sortOptions = getSort(req.query);
    const { page, limit, skip } = getPagination(req.query);

    // Execute query
    const reviews = await Review.find(query)
      .populate('user', 'name avatar')
      .populate('room', 'name type images')
      .populate('booking', 'bookingId checkIn checkOut')
      .sort(sortOptions)
      .skip(skip)
      .limit(limit);

    // Get total count
    const total = await Review.countDocuments(query);

    sendSuccess(res, {
      reviews,
      pagination: buildPaginationMeta(page, limit, total)
    });
  } catch (error) {
    console.error('Get reviews error:', error);
    sendError(res, 500, 'Server error fetching reviews');
  }
});

// @route   GET /api/reviews/:id
// @desc    Get single review by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const review = await Review.findById(req.params.id)
      .populate('user', 'name avatar')
      .populate('room', 'name type images location')
      .populate('booking', 'bookingId checkIn checkOut')
      .populate('response.respondedBy', 'name');

    if (!review) {
      return sendError(res, 404, 'Review not found');
    }

    sendSuccess(res, { review });
  } catch (error) {
    console.error('Get review error:', error);
    sendError(res, 500, 'Server error fetching review');
  }
});

// @route   POST /api/reviews
// @desc    Create a new review
// @access  Private
router.post('/', protect, [
  body('room').isMongoId().withMessage('Valid room ID is required'),
  body('booking').isMongoId().withMessage('Valid booking ID is required'),
  body('rating.overall').isInt({ min: 1, max: 5 }).withMessage('Overall rating must be between 1 and 5'),
  body('title').trim().isLength({ min: 2, max: 100 }).withMessage('Title must be between 2 and 100 characters'),
  body('comment').trim().isLength({ min: 10, max: 1000 }).withMessage('Comment must be between 10 and 1000 characters')
], handleValidationErrors, async (req, res) => {
  try {
    const {
      room,
      booking,
      rating,
      title,
      comment,
      images = [],
      tags = []
    } = req.body;

    // Check if review already exists for this booking
    const existingReview = await Review.findOne({ booking });
    if (existingReview) {
      return sendError(res, 400, 'Review already exists for this booking');
    }

    // Create review
    const review = await Review.create({
      user: req.user._id,
      room,
      booking,
      rating,
      title,
      comment,
      images,
      tags,
      moderation: {
        status: 'approved' // Auto-approve for now, can be changed to pending for moderation
      }
    });

    // Populate and return review
    const populatedReview = await Review.findById(review._id)
      .populate('user', 'name avatar')
      .populate('room', 'name type')
      .populate('booking', 'bookingId');

    sendSuccess(res, { review: populatedReview }, 'Review created successfully', 201);
  } catch (error) {
    console.error('Create review error:', error);
    sendError(res, 500, 'Server error creating review');
  }
});

// @route   PUT /api/reviews/:id
// @desc    Update a review
// @access  Private (with authorization)
router.put('/:id', protect, authorizeReviewAccess, [
  body('rating.overall').optional().isInt({ min: 1, max: 5 }).withMessage('Overall rating must be between 1 and 5'),
  body('title').optional().trim().isLength({ min: 2, max: 100 }).withMessage('Title must be between 2 and 100 characters'),
  body('comment').optional().trim().isLength({ min: 10, max: 1000 }).withMessage('Comment must be between 10 and 1000 characters')
], handleValidationErrors, async (req, res) => {
  try {
    const { rating, title, comment, images, tags } = req.body;
    const updateData = {};

    if (rating) updateData.rating = rating;
    if (title) updateData.title = title;
    if (comment) updateData.comment = comment;
    if (images) updateData.images = images;
    if (tags) updateData.tags = tags;

    // Update review
    const updatedReview = await Review.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    )
    .populate('user', 'name avatar')
    .populate('room', 'name type')
    .populate('booking', 'bookingId');

    sendSuccess(res, { review: updatedReview }, 'Review updated successfully');
  } catch (error) {
    console.error('Update review error:', error);
    sendError(res, 500, 'Server error updating review');
  }
});

// @route   DELETE /api/reviews/:id
// @desc    Delete a review
// @access  Private (with authorization)
router.delete('/:id', protect, authorizeReviewAccess, async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return sendError(res, 404, 'Review not found');
    }

    await Review.findByIdAndDelete(req.params.id);

    sendSuccess(res, undefined, 'Review deleted successfully');
  } catch (error) {
    console.error('Delete review error:', error);
    sendError(res, 500, 'Server error deleting review');
  }
});

// @route   POST /api/reviews/:id/helpful
// @desc    Mark review as helpful
// @access  Private
router.post('/:id/helpful', protect, async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return sendError(res, 404, 'Review not found');
    }

    await review.markHelpful(req.user._id);

    sendSuccess(res, { helpfulCount: review.helpful.count }, 'Review marked as helpful');
  } catch (error) {
    console.error('Mark helpful error:', error);
    sendError(res, 500, 'Server error marking review as helpful');
  }
});

// @route   POST /api/reviews/:id/respond
// @desc    Add response to review (Admin/Staff only)
// @access  Private (Admin/Staff only)
router.post('/:id/respond', protect, authorize('admin', 'staff'), [
  body('content').trim().isLength({ min: 2, max: 1000 }).withMessage('Response must be between 2 and 1000 characters')
], handleValidationErrors, async (req, res) => {
  try {
    const { content } = req.body;

    const review = await Review.findById(req.params.id);

    if (!review) {
      return sendError(res, 404, 'Review not found');
    }

    await review.addResponse(content, req.user._id);

    const updatedReview = await Review.findById(req.params.id)
      .populate('user', 'name avatar')
      .populate('response.respondedBy', 'name');

    sendSuccess(res, { review: updatedReview }, 'Response added successfully');
  } catch (error) {
    console.error('Add response error:', error);
    sendError(res, 500, 'Server error adding response');
  }
});

// @route   PUT /api/reviews/:id/moderate
// @desc    Moderate review (Admin only)
// @access  Private (Admin only)
router.put('/:id/moderate', protect, authorize('admin'), [
  body('status').isIn(['pending', 'approved', 'rejected', 'flagged']).withMessage('Invalid moderation status'),
  body('rejectionReason').optional().trim().isLength({ max: 500 }).withMessage('Rejection reason cannot exceed 500 characters')
], handleValidationErrors, async (req, res) => {
  try {
    const { status, rejectionReason } = req.body;

    const review = await Review.findById(req.params.id);

    if (!review) {
      return sendError(res, 404, 'Review not found');
    }

    review.moderation = {
      status,
      reviewedBy: req.user._id,
      reviewedAt: new Date(),
      rejectionReason: status === 'rejected' ? rejectionReason : undefined
    };

    await review.save();

    const updatedReview = await Review.findById(req.params.id)
      .populate('user', 'name avatar')
      .populate('moderation.reviewedBy', 'name');

    sendSuccess(res, { review: updatedReview }, `Review ${status} successfully`);
  } catch (error) {
    console.error('Moderate review error:', error);
    sendError(res, 500, 'Server error moderating review');
  }
});

// @route   GET /api/reviews/statistics
// @desc    Get review statistics
// @access  Private (Admin/Staff only)
router.get('/statistics/dashboard', protect, authorize('admin', 'staff'), async (req, res) => {
  try {
    const { roomId } = req.query;

    const statistics = await Review.getStatistics(roomId);

    sendSuccess(res, {
      statistics: statistics[0] || {
        totalReviews: 0,
        averageRating: 0,
        ratingCounts: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
        sentimentCounts: { positive: 0, neutral: 0, negative: 0 }
      },
      roomId
    });
  } catch (error) {
    console.error('Get review statistics error:', error);
    sendError(res, 500, 'Server error fetching review statistics');
  }
});

module.exports = router;
