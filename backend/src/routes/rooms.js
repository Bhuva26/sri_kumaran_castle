const express = require('express');
const { body, validationResult } = require('express-validator');
const Room = require('../models/Room');
const { protect, authorize, optionalAuth } = require('../middleware/auth');

const router = express.Router();

// Escape special regex characters so user input can't inject regex
// operators (ReDoS / unintended matching) when used in a $regex query.
const escapeRegex = (str) => String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// @route   GET /api/rooms
// @desc    Get all rooms with filtering and pagination
// @access  Public
router.get('/', optionalAuth, async (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      type,
      minPrice,
      maxPrice,
      guests,
      amenities,
      checkIn,
      checkOut,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      search
    } = req.query;

    // Build query
    const query = {
      isActive: true,
      'availability.isAvailable': true
    };

    // Filter by room type
    if (type) {
      query.type = type;
    }

    // Filter by price range
    if (minPrice || maxPrice) {
      query['price.base'] = {};
      if (minPrice) query['price.base'].$gte = parseFloat(minPrice);
      if (maxPrice) query['price.base'].$lte = parseFloat(maxPrice);
    }

    // Filter by guest capacity
    if (guests) {
      query['capacity.adults'] = { $gte: parseInt(guests) };
    }

    // Filter by amenities
    if (amenities) {
      const amenityArray = Array.isArray(amenities) ? amenities : amenities.split(',');
      query.amenities = { $all: amenityArray };
    }

    // Search functionality
    if (search) {
      const safeSearch = escapeRegex(search);
      query.$or = [
        { name: { $regex: safeSearch, $options: 'i' } },
        { description: { $regex: safeSearch, $options: 'i' } },
        { 'location.roomNumber': { $regex: safeSearch, $options: 'i' } }
      ];
    }

    // Sorting
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Execute query
    const rooms = await Room.find(query)
      .populate('createdBy', 'name')
      .sort(sortOptions)
      .skip(skip)
      .limit(parseInt(limit));

    // Filter by availability if dates are provided
    let availableRooms = rooms;
    if (checkIn && checkOut) {
      availableRooms = rooms.filter(room => 
        room.isAvailableForDates(checkIn, checkOut)
      );
    }

    // Get total count
    const total = await Room.countDocuments(query);

    res.json({
      success: true,
      data: {
        rooms: availableRooms,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit))
        },
        filters: {
          type,
          minPrice,
          maxPrice,
          guests,
          amenities,
          checkIn,
          checkOut,
          search
        }
      }
    });
  } catch (error) {
    console.error('Get rooms error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching rooms'
    });
  }
});

// @route   GET /api/rooms/:id
// @desc    Get single room by ID
// @access  Public
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const room = await Room.findById(req.params.id)
      .populate('createdBy', 'name')
      .populate('reviews', 'rating.overall title comment user createdAt')
      .populate({
        path: 'reviews',
        populate: {
          path: 'user',
          select: 'name avatar'
        }
      });

    if (!room) {
      return res.status(404).json({
        success: false,
        message: 'Room not found'
      });
    }

    if (!room.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Room is not available'
      });
    }

    res.json({
      success: true,
      data: {
        room
      }
    });
  } catch (error) {
    console.error('Get room error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching room'
    });
  }
});

// @route   POST /api/rooms
// @desc    Create a new room
// @access  Private (Admin/Staff only)
router.post('/', protect, authorize('admin', 'staff'), [
  body('name').trim().isLength({ min: 2, max: 100 }).withMessage('Room name must be between 2 and 100 characters'),
  body('type').isIn(['standard', 'deluxe', 'premier', 'suite', 'family']).withMessage('Invalid room type'),
  body('description').trim().isLength({ min: 10, max: 1000 }).withMessage('Description must be between 10 and 1000 characters'),
  body('price.base').isNumeric().withMessage('Base price must be a number'),
  body('capacity.adults').isInt({ min: 1, max: 10 }).withMessage('Adult capacity must be between 1 and 10'),
  body('size').isNumeric().withMessage('Room size must be a number'),
  body('bedType').isIn(['single', 'double', 'queen', 'king', 'twin', 'sofa-cum-bed']).withMessage('Invalid bed type'),
  body('location.floor').isInt().withMessage('Floor must be an integer'),
  body('location.roomNumber').trim().notEmpty().withMessage('Room number is required')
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

    // Check if room number already exists
    const existingRoom = await Room.findOne({ 
      'location.roomNumber': req.body.location.roomNumber 
    });

    if (existingRoom) {
      return res.status(400).json({
        success: false,
        message: 'Room number already exists'
      });
    }

    // Create room
    const room = await Room.create({
      ...req.body,
      createdBy: req.user._id
    });

    const populatedRoom = await Room.findById(room._id)
      .populate('createdBy', 'name');

    res.status(201).json({
      success: true,
      message: 'Room created successfully',
      data: {
        room: populatedRoom
      }
    });
  } catch (error) {
    console.error('Create room error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error creating room'
    });
  }
});

// @route   PUT /api/rooms/:id
// @desc    Update a room
// @access  Private (Admin/Staff only)
router.put('/:id', protect, authorize('admin', 'staff'), [
  body('name').optional().trim().isLength({ min: 2, max: 100 }).withMessage('Room name must be between 2 and 100 characters'),
  body('type').optional().isIn(['standard', 'deluxe', 'premier', 'suite', 'family']).withMessage('Invalid room type'),
  body('description').optional().trim().isLength({ min: 10, max: 1000 }).withMessage('Description must be between 10 and 1000 characters'),
  body('price.base').optional().isNumeric().withMessage('Base price must be a number'),
  body('capacity.adults').optional().isInt({ min: 1, max: 10 }).withMessage('Adult capacity must be between 1 and 10'),
  body('size').optional().isNumeric().withMessage('Room size must be a number'),
  body('bedType').optional().isIn(['single', 'double', 'queen', 'king', 'twin', 'sofa-cum-bed']).withMessage('Invalid bed type'),
  body('location.floor').optional().isInt().withMessage('Floor must be an integer'),
  body('location.roomNumber').optional().trim().notEmpty().withMessage('Room number is required')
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

    // Check if room exists
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: 'Room not found'
      });
    }

    // Check if room number is being changed and if it already exists
    if (req.body.location?.roomNumber && 
        req.body.location.roomNumber !== room.location.roomNumber) {
      const existingRoom = await Room.findOne({ 
        'location.roomNumber': req.body.location.roomNumber,
        _id: { $ne: req.params.id }
      });

      if (existingRoom) {
        return res.status(400).json({
          success: false,
          message: 'Room number already exists'
        });
      }
    }

    // Update room
    const updatedRoom = await Room.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        lastUpdatedBy: req.user._id
      },
      { new: true, runValidators: true }
    ).populate('createdBy lastUpdatedBy', 'name');

    res.json({
      success: true,
      message: 'Room updated successfully',
      data: {
        room: updatedRoom
      }
    });
  } catch (error) {
    console.error('Update room error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error updating room'
    });
  }
});

// @route   DELETE /api/rooms/:id
// @desc    Delete a room (soft delete)
// @access  Private (Admin only)
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: 'Room not found'
      });
    }

    // Soft delete by setting isActive to false
    room.isActive = false;
    room.lastUpdatedBy = req.user._id;
    await room.save();

    res.json({
      success: true,
      message: 'Room deleted successfully'
    });
  } catch (error) {
    console.error('Delete room error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error deleting room'
    });
  }
});

// @route   GET /api/rooms/types
// @desc    Get all room types
// @access  Public
router.get('/types/list', async (req, res) => {
  try {
    const types = await Room.distinct('type', { isActive: true });
    
    res.json({
      success: true,
      data: {
        types: types.sort()
      }
    });
  } catch (error) {
    console.error('Get room types error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching room types'
    });
  }
});

// @route   GET /api/rooms/amenities
// @desc    Get all available amenities
// @access  Public
router.get('/amenities/list', async (req, res) => {
  try {
    const amenities = await Room.distinct('amenities', { isActive: true });
    
    res.json({
      success: true,
      data: {
        amenities: amenities.sort()
      }
    });
  } catch (error) {
    console.error('Get amenities error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching amenities'
    });
  }
});

// @route   POST /api/rooms/:id/check-availability
// @desc    Check room availability for specific dates
// @access  Public
router.post('/:id/check-availability', [
  body('checkIn').isISO8601().withMessage('Invalid check-in date'),
  body('checkOut').isISO8601().withMessage('Invalid check-out date')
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

    const { checkIn, checkOut } = req.body;

    const room = await Room.findById(req.params.id);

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

    const isAvailable = room.isAvailableForDates(checkIn, checkOut);
    const pricing = room.calculatePrice(checkIn, checkOut);

    res.json({
      success: true,
      data: {
        isAvailable,
        pricing,
        room: {
          id: room._id,
          name: room.name,
          type: room.type,
          capacity: room.capacity,
          amenities: room.amenities
        }
      }
    });
  } catch (error) {
    console.error('Check availability error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error checking availability'
    });
  }
});

// @route   GET /api/rooms/featured
// @desc    Get featured rooms
// @access  Public
router.get('/featured/list', async (req, res) => {
  try {
    const { limit = 6 } = req.query;

    const rooms = await Room.find({ 
      isActive: true, 
      'availability.isAvailable': true,
      'ratings.average': { $gte: 4 }
    })
    .populate('createdBy', 'name')
    .sort({ 'ratings.average': -1, 'ratings.count': -1 })
    .limit(parseInt(limit));

    res.json({
      success: true,
      data: {
        rooms
      }
    });
  } catch (error) {
    console.error('Get featured rooms error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching featured rooms'
    });
  }
});

module.exports = router;
