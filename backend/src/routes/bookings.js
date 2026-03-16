const express = require('express');
const { body, validationResult } = require('express-validator');
const Booking = require('../models/Booking');
const Room = require('../models/Room');
const { protect, authorize, authorizeBookingAccess } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/bookings
// @desc    Get all bookings (with filtering for admin/staff, user's bookings for regular users)
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      status,
      checkIn,
      checkOut,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    // Build query based on user role
    let query = {};
    
    if (req.user.role === 'user') {
      query.user = req.user._id;
    }

    // Filter by status
    if (status) {
      query.status = status;
    }

    // Filter by date range
    if (checkIn || checkOut) {
      query.$and = [];
      if (checkIn) {
        query.$and.push({ checkIn: { $gte: new Date(checkIn) } });
      }
      if (checkOut) {
        query.$and.push({ checkOut: { $lte: new Date(checkOut) } });
      }
    }

    // Sorting
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Execute query
    const bookings = await Booking.find(query)
      .populate('user', 'name email phone')
      .populate('room', 'name type images location')
      .sort(sortOptions)
      .skip(skip)
      .limit(parseInt(limit));

    // Get total count
    const total = await Booking.countDocuments(query);

    res.json({
      success: true,
      data: {
        bookings,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit))
        }
      }
    });
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching bookings'
    });
  }
});

// @route   GET /api/bookings/:id
// @desc    Get single booking by ID
// @access  Private (with authorization)
router.get('/:id', protect, authorizeBookingAccess, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('user', 'name email phone')
      .populate('room', 'name type images location amenities')
      .populate('createdBy', 'name')
      .populate('lastUpdatedBy', 'name')
      .populate('timeline.updatedBy', 'name');

    res.json({
      success: true,
      data: {
        booking
      }
    });
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching booking'
    });
  }
});

// @route   POST /api/bookings
// @desc    Create a new booking
// @access  Private
router.post('/', protect, [
  body('room').isMongoId().withMessage('Valid room ID is required'),
  body('checkIn').isISO8601().withMessage('Invalid check-in date'),
  body('checkOut').isISO8601().withMessage('Invalid check-out date'),
  body('guests.adults').isInt({ min: 1, max: 10 }).withMessage('Adults must be between 1 and 10'),
  body('guests.children').optional().isInt({ min: 0, max: 5 }).withMessage('Children must be between 0 and 5'),
  body('guestDetails.firstName').trim().isLength({ min: 2 }).withMessage('First name is required'),
  body('guestDetails.lastName').trim().isLength({ min: 2 }).withMessage('Last name is required'),
  body('guestDetails.email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('guestDetails.phone').matches(/^[6-9]\d{9}$/).withMessage('Valid phone number is required'),
  body('payment.method').isIn(['cash', 'card', 'upi', 'bank-transfer', 'wallet']).withMessage('Invalid payment method')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const {
      room: roomId,
      checkIn,
      checkOut,
      guests,
      guestDetails,
      payment,
      specialRequests = []
    } = req.body;

    // Validate dates
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);

    if (checkInDate <= new Date()) {
      return res.status(400).json({
        success: false,
        message: 'Check-in date must be in the future'
      });
    }

    if (checkOutDate <= checkInDate) {
      return res.status(400).json({
        success: false,
        message: 'Check-out date must be after check-in date'
      });
    }

    // Check room exists and is available
    const room = await Room.findById(roomId);
    if (!room) {
      return res.status(404).json({
        success: false,
        message: 'Room not found'
      });
    }

    if (!room.isActive || !room.availability.isAvailable) {
      return res.status(400).json({
        success: false,
        message: 'Room is not available'
      });
    }

    // Check room capacity
    if (guests.adults > room.capacity.adults) {
      return res.status(400).json({
        success: false,
        message: `Room can only accommodate ${room.capacity.adults} adults`
      });
    }

    // Check availability for dates
    const isAvailable = room.isAvailableForDates(checkIn, checkOut);
    if (!isAvailable) {
      return res.status(400).json({
        success: false,
        message: 'Room is not available for the selected dates'
      });
    }

    // Calculate pricing
    const pricing = room.calculatePrice(checkIn, checkOut, guests.adults + guests.children);

    // Check for existing bookings for same room and dates
    const existingBooking = await Booking.findOne({
      room: roomId,
      status: { $in: ['pending', 'confirmed'] },
      $or: [
        { checkIn: { $lt: checkOutDate }, checkOut: { $gt: checkInDate } }
      ]
    });

    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message: 'Room is already booked for these dates'
      });
    }

    // Create booking
    const booking = await Booking.create({
      user: req.user._id,
      room: roomId,
      checkIn: checkInDate,
      checkOut: checkOutDate,
      guests,
      guestDetails,
      pricing: {
        ...pricing,
        taxes: Math.round(pricing.totalPrice * 0.18), // 18% GST
        totalAmount: Math.round(pricing.totalPrice * 1.18) // Including taxes
      },
      payment: {
        ...payment,
        amount: Math.round(pricing.totalPrice * 1.18),
        status: 'pending'
      },
      services: [],
      timeline: [{
        status: 'pending',
        timestamp: new Date(),
        note: 'Booking created',
        updatedBy: req.user._id
      }],
      createdBy: req.user._id,
      notes: specialRequests.map(request => ({
        content: request,
        addedBy: req.user._id,
        addedAt: new Date(),
        isInternal: false
      }))
    });

    // Block dates in room
    room.availability.blockedDates.push({
      from: checkInDate,
      to: checkOutDate,
      reason: 'booking'
    });
    await room.save();

    // Populate and return booking
    const populatedBooking = await Booking.findById(booking._id)
      .populate('user', 'name email')
      .populate('room', 'name type images location');

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: {
        booking: populatedBooking
      }
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error creating booking'
    });
  }
});

// @route   PUT /api/bookings/:id/status
// @desc    Update booking status
// @access  Private (Admin/Staff only)
router.put('/:id/status', protect, authorize('admin', 'staff'), [
  body('status').isIn(['pending', 'confirmed', 'checked-in', 'checked-out', 'cancelled', 'no-show']).withMessage('Invalid status'),
  body('note').optional().trim().isLength({ max: 500 }).withMessage('Note cannot exceed 500 characters')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { status, note } = req.body;

    const booking = await Booking.findById(req.params.id).populate('room');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Update booking status
    await booking.updateStatus(status, req.user._id, note);

    // If booking is cancelled, unblock room dates
    if (status === 'cancelled') {
      const room = booking.room;
      room.availability.blockedDates = room.availability.blockedDates.filter(
        blocked => 
          !(blocked.from.equals(booking.checkIn) && blocked.to.equals(booking.checkOut))
      );
      await room.save();
    }

    // Return updated booking
    const updatedBooking = await Booking.findById(req.params.id)
      .populate('user', 'name email')
      .populate('room', 'name type');

    res.json({
      success: true,
      message: `Booking status updated to ${status}`,
      data: {
        booking: updatedBooking
      }
    });
  } catch (error) {
    console.error('Update booking status error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error updating booking status'
    });
  }
});

// @route   POST /api/bookings/:id/cancel
// @desc    Cancel a booking
// @access  Private (with authorization)
router.post('/:id/cancel', protect, authorizeBookingAccess, [
  body('reason').optional().trim().isLength({ max: 500 }).withMessage('Reason cannot exceed 500 characters')
], async (req, res) => {
  try {
    const { reason } = req.body;

    const booking = await Booking.findById(req.params.id).populate('room');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check if booking can be cancelled
    const canCancel = booking.canBeCancelled();
    if (!canCancel.canCancel) {
      return res.status(400).json({
        success: false,
        message: canCancel.reason
      });
    }

    // Calculate refund
    const refund = booking.calculateRefund();

    // Update booking
    booking.status = 'cancelled';
    booking.cancellation = {
      reason: reason || 'Customer request',
      cancelledAt: new Date(),
      cancelledBy: req.user._id,
      refundAmount: refund.refundAmount,
      refundStatus: 'pending'
    };

    await booking.updateStatus('cancelled', req.user._id, reason || 'Customer request');

    // Unblock room dates
    const room = booking.room;
    room.availability.blockedDates = room.availability.blockedDates.filter(
      blocked => 
        !(blocked.from.equals(booking.checkIn) && blocked.to.equals(booking.checkOut))
    );
    await room.save();

    // Return updated booking
    const updatedBooking = await Booking.findById(req.params.id)
      .populate('user', 'name email')
      .populate('room', 'name type');

    res.json({
      success: true,
      message: 'Booking cancelled successfully',
      data: {
        booking: updatedBooking,
        refund
      }
    });
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error cancelling booking'
    });
  }
});

// @route   POST /api/bookings/:id/payment
// @desc    Update payment status
// @access  Private (Admin/Staff only)
router.post('/:id/payment', protect, authorize('admin', 'staff'), [
  body('status').isIn(['pending', 'partial', 'paid', 'refunded', 'failed']).withMessage('Invalid payment status'),
  body('amount').optional().isNumeric().withMessage('Amount must be a number'),
  body('transactionId').optional().trim().isLength({ max: 100 }).withMessage('Transaction ID cannot exceed 100 characters')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { status, amount, transactionId } = req.body;

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Update payment
    booking.payment.status = status;
    if (amount) booking.payment.amount = amount;
    if (transactionId) booking.payment.transactionId = transactionId;
    if (status === 'paid') booking.payment.paidAt = new Date();

    await booking.save();

    // If payment is confirmed, update booking status
    if (status === 'paid' && booking.status === 'pending') {
      await booking.updateStatus('confirmed', req.user._id, 'Payment confirmed');
    }

    const updatedBooking = await Booking.findById(req.params.id)
      .populate('user', 'name email')
      .populate('room', 'name type');

    res.json({
      success: true,
      message: 'Payment updated successfully',
      data: {
        booking: updatedBooking
      }
    });
  } catch (error) {
    console.error('Update payment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error updating payment'
    });
  }
});

// @route   GET /api/bookings/statistics
// @desc    Get booking statistics
// @access  Private (Admin/Staff only)
router.get('/statistics/dashboard', protect, authorize('admin', 'staff'), async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    const start = startDate ? new Date(startDate) : new Date(new Date().setDate(new Date().getDate() - 30));
    const end = endDate ? new Date(endDate) : new Date();

    const statistics = await Booking.getStatistics(start, end);

    // Get additional statistics
    const [
      totalRevenue,
      totalBookings,
      confirmedBookings,
      cancelledBookings,
      averageBookingValue
    ] = await Promise.all([
      Booking.aggregate([
        { $match: { createdAt: { $gte: start, $lte: end }, status: { $in: ['confirmed', 'checked-in', 'checked-out'] } } },
        { $group: { _id: null, total: { $sum: '$pricing.totalAmount' } } }
      ]),
      Booking.countDocuments({ createdAt: { $gte: start, $lte: end } }),
      Booking.countDocuments({ createdAt: { $gte: start, $lte: end }, status: 'confirmed' }),
      Booking.countDocuments({ createdAt: { $gte: start, $lte: end }, status: 'cancelled' }),
      Booking.aggregate([
        { $match: { createdAt: { $gte: start, $lte: end }, status: { $in: ['confirmed', 'checked-in', 'checked-out'] } } },
        { $group: { _id: null, average: { $avg: '$pricing.totalAmount' } } }
      ])
    ]);

    res.json({
      success: true,
      data: {
        statistics: statistics[0] || { totalBookings: 0, totalRevenue: 0, statusBreakdown: [] },
        totalRevenue: totalRevenue[0]?.total || 0,
        totalBookings,
        confirmedBookings,
        cancelledBookings,
        averageBookingValue: averageBookingValue[0]?.average || 0,
        period: { startDate: start, endDate: end }
      }
    });
  } catch (error) {
    console.error('Get statistics error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching statistics'
    });
  }
});

module.exports = router;
