const express = require('express');
const { body } = require('express-validator');
const Booking = require('../models/Booking');
const Room = require('../models/Room');
const { protect, authorize, authorizeBookingAccess } = require('../middleware/auth');
const {
  sendSuccess,
  sendError,
  handleValidationErrors,
  getPagination,
  getSort,
  buildPaginationMeta,
  getDateRange
} = require('../utils');

const router = express.Router();

// @route   GET /api/bookings
// @desc    Get all bookings (with filtering for admin/staff, user's bookings for regular users)
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const { status, checkIn, checkOut } = req.query;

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

    const sortOptions = getSort(req.query);
    const { page, limit, skip } = getPagination(req.query);

    // Execute query
    const bookings = await Booking.find(query)
      .populate('user', 'name email phone')
      .populate('room', 'name type images location')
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
    console.error('Get bookings error:', error);
    sendError(res, 500, 'Server error fetching bookings');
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

    sendSuccess(res, { booking });
  } catch (error) {
    console.error('Get booking error:', error);
    sendError(res, 500, 'Server error fetching booking');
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
], handleValidationErrors, async (req, res) => {
  try {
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
      return sendError(res, 400, 'Check-in date must be in the future');
    }

    if (checkOutDate <= checkInDate) {
      return sendError(res, 400, 'Check-out date must be after check-in date');
    }

    // Check room exists and is available
    const room = await Room.findById(roomId);
    if (!room) {
      return sendError(res, 404, 'Room not found');
    }

    if (!room.isActive || !room.availability.isAvailable) {
      return sendError(res, 400, 'Room is not available');
    }

    // Check room capacity
    if (guests.adults > room.capacity.adults) {
      return sendError(res, 400, `Room can only accommodate ${room.capacity.adults} adults`);
    }

    // Check availability for dates
    const isAvailable = room.isAvailableForDates(checkIn, checkOut);
    if (!isAvailable) {
      return sendError(res, 400, 'Room is not available for the selected dates');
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
      return sendError(res, 400, 'Room is already booked for these dates');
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

    sendSuccess(res, { booking: populatedBooking }, 'Booking created successfully', 201);
  } catch (error) {
    console.error('Create booking error:', error);
    sendError(res, 500, 'Server error creating booking');
  }
});

// @route   PUT /api/bookings/:id/status
// @desc    Update booking status
// @access  Private (Admin/Staff only)
router.put('/:id/status', protect, authorize('admin', 'staff'), [
  body('status').isIn(['pending', 'confirmed', 'checked-in', 'checked-out', 'cancelled', 'no-show']).withMessage('Invalid status'),
  body('note').optional().trim().isLength({ max: 500 }).withMessage('Note cannot exceed 500 characters')
], handleValidationErrors, async (req, res) => {
  try {
    const { status, note } = req.body;

    const booking = await Booking.findById(req.params.id).populate('room');

    if (!booking) {
      return sendError(res, 404, 'Booking not found');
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

    sendSuccess(res, { booking: updatedBooking }, `Booking status updated to ${status}`);
  } catch (error) {
    console.error('Update booking status error:', error);
    sendError(res, 500, 'Server error updating booking status');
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
      return sendError(res, 404, 'Booking not found');
    }

    // Check if booking can be cancelled
    const canCancel = booking.canBeCancelled();
    if (!canCancel.canCancel) {
      return sendError(res, 400, canCancel.reason);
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

    sendSuccess(res, { booking: updatedBooking, refund }, 'Booking cancelled successfully');
  } catch (error) {
    console.error('Cancel booking error:', error);
    sendError(res, 500, 'Server error cancelling booking');
  }
});

// @route   POST /api/bookings/:id/payment
// @desc    Update payment status
// @access  Private (Admin/Staff only)
router.post('/:id/payment', protect, authorize('admin', 'staff'), [
  body('status').isIn(['pending', 'partial', 'paid', 'refunded', 'failed']).withMessage('Invalid payment status'),
  body('amount').optional().isNumeric().withMessage('Amount must be a number'),
  body('transactionId').optional().trim().isLength({ max: 100 }).withMessage('Transaction ID cannot exceed 100 characters')
], handleValidationErrors, async (req, res) => {
  try {
    const { status, amount, transactionId } = req.body;

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return sendError(res, 404, 'Booking not found');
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

    sendSuccess(res, { booking: updatedBooking }, 'Payment updated successfully');
  } catch (error) {
    console.error('Update payment error:', error);
    sendError(res, 500, 'Server error updating payment');
  }
});

// @route   GET /api/bookings/statistics
// @desc    Get booking statistics
// @access  Private (Admin/Staff only)
router.get('/statistics/dashboard', protect, authorize('admin', 'staff'), async (req, res) => {
  try {
    const { start, end } = getDateRange(req.query);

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

    sendSuccess(res, {
      statistics: statistics[0] || { totalBookings: 0, totalRevenue: 0, statusBreakdown: [] },
      totalRevenue: totalRevenue[0]?.total || 0,
      totalBookings,
      confirmedBookings,
      cancelledBookings,
      averageBookingValue: averageBookingValue[0]?.average || 0,
      period: { startDate: start, endDate: end }
    });
  } catch (error) {
    console.error('Get statistics error:', error);
    sendError(res, 500, 'Server error fetching statistics');
  }
});

module.exports = router;
