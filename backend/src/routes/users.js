const express = require('express');
const { body } = require('express-validator');
const User = require('../models/User');
const Booking = require('../models/Booking');
const Review = require('../models/Review');
const { protect, authorize, authorizeOwner } = require('../middleware/auth');
const {
  sendSuccess,
  sendError,
  handleValidationErrors,
  getPagination,
  getSort,
  buildPaginationMeta
} = require('../utils');

const router = express.Router();

// @route   GET /api/users
// @desc    Get all users (Admin/Staff only)
// @access  Private (Admin/Staff only)
router.get('/', protect, authorize('admin', 'staff'), async (req, res) => {
  try {
    const { role, search } = req.query;

    // Build query
    const query = {};

    if (role) {
      query.role = role;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } }
      ];
    }

    const sortOptions = getSort(req.query);
    const { page, limit, skip } = getPagination(req.query);

    // Execute query
    const users = await User.find(query)
      .select('-password')
      .sort(sortOptions)
      .skip(skip)
      .limit(limit);

    // Get total count
    const total = await User.countDocuments(query);

    sendSuccess(res, {
      users,
      pagination: buildPaginationMeta(page, limit, total)
    });
  } catch (error) {
    console.error('Get users error:', error);
    sendError(res, 500, 'Server error fetching users');
  }
});

// @route   GET /api/users/:id
// @desc    Get user by ID
// @access  Private (with authorization)
router.get('/:id', protect, authorizeOwner('user'), async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select('-password')
      .populate('bookings')
      .populate('reviews');

    if (!user) {
      return sendError(res, 404, 'User not found');
    }

    sendSuccess(res, { user });
  } catch (error) {
    console.error('Get user error:', error);
    sendError(res, 500, 'Server error fetching user');
  }
});

// @route   PUT /api/users/:id
// @desc    Update user (Admin/Staff only or own profile)
// @access  Private (with authorization)
router.put('/:id', protect, [
  body('name').optional().trim().isLength({ min: 2, max: 50 }).withMessage('Name must be between 2 and 50 characters'),
  body('phone').optional().matches(/^[6-9]\d{9}$/).withMessage('Please provide a valid 10-digit phone number'),
  body('role').optional().isIn(['user', 'staff', 'admin']).withMessage('Invalid role')
], handleValidationErrors, async (req, res) => {
  try {
    const { name, phone, role, isVerified, preferences } = req.body;
    const updateData = {};

    // Only admin can change role and verification status
    if (req.user.role === 'admin') {
      if (role) updateData.role = role;
      if (typeof isVerified === 'boolean') updateData.isVerified = isVerified;
    }

    // Users can update their own profile
    if (req.user._id.toString() === req.params.id || req.user.role === 'admin') {
      if (name) updateData.name = name;
      if (phone) updateData.phone = phone;
      if (preferences) updateData.preferences = preferences;
    }

    // Check if user exists
    const user = await User.findById(req.params.id);
    if (!user) {
      return sendError(res, 404, 'User not found');
    }

    // Update user
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');

    sendSuccess(res, { user: updatedUser }, 'User updated successfully');
  } catch (error) {
    console.error('Update user error:', error);
    sendError(res, 500, 'Server error updating user');
  }
});

// @route   DELETE /api/users/:id
// @desc    Delete user (Admin only)
// @access  Private (Admin only)
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return sendError(res, 404, 'User not found');
    }

    // Check if user has active bookings
    const activeBookings = await Booking.countDocuments({
      user: req.params.id,
      status: { $in: ['pending', 'confirmed', 'checked-in'] }
    });

    if (activeBookings > 0) {
      return sendError(res, 400, 'Cannot delete user with active bookings');
    }

    await User.findByIdAndDelete(req.params.id);

    sendSuccess(res, undefined, 'User deleted successfully');
  } catch (error) {
    console.error('Delete user error:', error);
    sendError(res, 500, 'Server error deleting user');
  }
});

// @route   GET /api/users/:id/bookings
// @desc    Get user's bookings
// @access  Private (with authorization)
router.get('/:id/bookings', protect, authorizeOwner('user'), async (req, res) => {
  try {
    const { status } = req.query;

    // Build query
    const query = { user: req.params.id };

    if (status) {
      query.status = status;
    }

    const sortOptions = getSort(req.query);
    const { page, limit, skip } = getPagination(req.query);

    // Execute query
    const bookings = await Booking.find(query)
      .populate('room', 'name type images')
      .sort(sortOptions)
      .skip(skip)
      .limit(limit);

    // Get total count
    const total = await Booking.countDocuments(query);

    sendSuccess(res, {
      bookings,
      pagination: buildPaginationMeta(page, limit, total)
    });
  } catch (error) {
    console.error('Get user bookings error:', error);
    sendError(res, 500, 'Server error fetching user bookings');
  }
});

// @route   GET /api/users/:id/reviews
// @desc    Get user's reviews
// @access  Private (with authorization)
router.get('/:id/reviews', protect, authorizeOwner('user'), async (req, res) => {
  try {
    // Build query
    const query = { user: req.params.id };

    const sortOptions = getSort(req.query);
    const { page, limit, skip } = getPagination(req.query);

    // Execute query
    const reviews = await Review.find(query)
      .populate('room', 'name type')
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
    console.error('Get user reviews error:', error);
    sendError(res, 500, 'Server error fetching user reviews');
  }
});

// @route   POST /api/users/:id/verify
// @desc    Verify user email (Admin only)
// @access  Private (Admin only)
router.post('/:id/verify', protect, authorize('admin'), async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return sendError(res, 404, 'User not found');
    }

    user.isVerified = true;
    user.verificationToken = undefined;
    await user.save();

    sendSuccess(res, {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        isVerified: user.isVerified
      }
    }, 'User verified successfully');
  } catch (error) {
    console.error('Verify user error:', error);
    sendError(res, 500, 'Server error verifying user');
  }
});

module.exports = router;
