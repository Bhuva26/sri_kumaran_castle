const express = require('express');
const Booking = require('../models/Booking');
const Room = require('../models/Room');
const User = require('../models/User');
const Review = require('../models/Review');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/analytics/dashboard
// @desc    Get dashboard analytics
// @access  Private (Admin/Staff only)
router.get('/dashboard', protect, authorize('admin', 'staff'), async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    const start = startDate ? new Date(startDate) : new Date(new Date().setDate(new Date().getDate() - 30));
    const end = endDate ? new Date(endDate) : new Date();

    // Get all analytics data in parallel
    const [
      bookingStats,
      roomStats,
      userStats,
      reviewStats,
      revenueStats,
      occupancyStats
    ] = await Promise.all([
      // Booking statistics
      Booking.aggregate([
        { $match: { createdAt: { $gte: start, $lte: end } } },
        {
          $group: {
            _id: '$status',
            count: { $sum: 1 },
            totalRevenue: { $sum: '$pricing.totalAmount' }
          }
        }
      ]),
      
      // Room statistics
      Room.aggregate([
        { $match: { isActive: true } },
        {
          $group: {
            _id: '$type',
            count: { $sum: 1 },
            averagePrice: { $avg: '$price.base' },
            averageRating: { $avg: '$ratings.average' }
          }
        }
      ]),
      
      // User statistics
      User.aggregate([
        { $match: { createdAt: { $gte: start, $lte: end } } },
        {
          $group: {
            _id: '$role',
            count: { $sum: 1 }
          }
        }
      ]),
      
      // Review statistics
      Review.aggregate([
        { $match: { createdAt: { $gte: start, $lte: end }, 'moderation.status': 'approved' } },
        {
          $group: {
            _id: null,
            totalReviews: { $sum: 1 },
            averageRating: { $avg: '$rating.overall' },
            sentimentCounts: {
              $push: '$sentiment.label'
            }
          }
        }
      ]),
      
      // Revenue statistics
      Booking.aggregate([
        { $match: { createdAt: { $gte: start, $lte: end }, status: { $in: ['confirmed', 'checked-in', 'checked-out'] } } },
        {
          $group: {
            _id: {
              year: { $year: '$createdAt' },
              month: { $month: '$createdAt' },
              day: { $dayOfMonth: '$createdAt' }
            },
            dailyRevenue: { $sum: '$pricing.totalAmount' },
            bookingCount: { $sum: 1 }
          }
        },
        { $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1 } }
      ]),
      
      // Occupancy statistics
      Booking.aggregate([
        { $match: { status: { $in: ['confirmed', 'checked-in'] } } },
        {
          $group: {
            _id: '$room',
            totalBookings: { $sum: 1 },
            totalNights: { $sum: '$nights' }
          }
        },
        {
          $lookup: {
            from: 'rooms',
            localField: '_id',
            foreignField: '_id',
            as: 'roomInfo'
          }
        },
        { $unwind: '$roomInfo' },
        {
          $project: {
            roomName: '$roomInfo.name',
            roomType: '$roomInfo.type',
            totalBookings: 1,
            totalNights: 1,
            occupancyRate: {
              $multiply: [
                { $divide: ['$totalNights', 30] }, // Assuming 30 days period
                100
              ]
            }
          }
        }
      ])
    ]);

    // Calculate overall statistics
    const totalBookings = bookingStats.reduce((sum, stat) => sum + stat.count, 0);
    const totalRevenue = bookingStats.reduce((sum, stat) => sum + (stat.totalRevenue || 0), 0);
    const totalRooms = roomStats.reduce((sum, stat) => sum + stat.count, 0);
    const totalUsers = userStats.reduce((sum, stat) => sum + stat.count, 0);
    const totalReviews = reviewStats[0]?.totalReviews || 0;
    const averageRating = reviewStats[0]?.averageRating || 0;

    res.json({
      success: true,
      data: {
        overview: {
          totalBookings,
          totalRevenue,
          totalRooms,
          totalUsers,
          totalReviews,
          averageRating: Math.round(averageRating * 100) / 100,
          period: { startDate: start, endDate: end }
        },
        bookingStats,
        roomStats,
        userStats,
        reviewStats: reviewStats[0] || { totalReviews: 0, averageRating: 0, sentimentCounts: [] },
        revenueStats,
        occupancyStats
      }
    });
  } catch (error) {
    console.error('Dashboard analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching dashboard analytics'
    });
  }
});

// @route   GET /api/analytics/revenue
// @desc    Get revenue analytics
// @access  Private (Admin/Staff only)
router.get('/revenue', protect, authorize('admin', 'staff'), async (req, res) => {
  try {
    const { startDate, endDate, period = 'daily' } = req.query;
    
    const start = startDate ? new Date(startDate) : new Date(new Date().setDate(new Date().getDate() - 30));
    const end = endDate ? new Date(endDate) : new Date();

    let groupBy;
    switch (period) {
      case 'hourly':
        groupBy = {
          year: { $year: '$createdAt' },
          month: { $month: '$createdAt' },
          day: { $dayOfMonth: '$createdAt' },
          hour: { $hour: '$createdAt' }
        };
        break;
      case 'daily':
        groupBy = {
          year: { $year: '$createdAt' },
          month: { $month: '$createdAt' },
          day: { $dayOfMonth: '$createdAt' }
        };
        break;
      case 'monthly':
        groupBy = {
          year: { $year: '$createdAt' },
          month: { $month: '$createdAt' }
        };
        break;
      case 'yearly':
        groupBy = {
          year: { $year: '$createdAt' }
        };
        break;
      default:
        groupBy = {
          year: { $year: '$createdAt' },
          month: { $month: '$createdAt' },
          day: { $dayOfMonth: '$createdAt' }
        };
    }

    const revenueData = await Booking.aggregate([
      { $match: { createdAt: { $gte: start, $lte: end }, status: { $in: ['confirmed', 'checked-in', 'checked-out'] } } },
      {
        $group: {
          _id: groupBy,
          revenue: { $sum: '$pricing.totalAmount' },
          bookings: { $sum: 1 },
          averageBookingValue: { $avg: '$pricing.totalAmount' }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1, '_id.hour': 1 } }
    ]);

    // Get revenue by room type
    const revenueByRoomType = await Booking.aggregate([
      { $match: { createdAt: { $gte: start, $lte: end }, status: { $in: ['confirmed', 'checked-in', 'checked-out'] } } },
      {
        $lookup: {
          from: 'rooms',
          localField: 'room',
          foreignField: '_id',
          as: 'roomInfo'
        }
      },
      { $unwind: '$roomInfo' },
      {
        $group: {
          _id: '$roomInfo.type',
          revenue: { $sum: '$pricing.totalAmount' },
          bookings: { $sum: 1 },
          averagePrice: { $avg: '$pricing.totalAmount' }
        }
      },
      { $sort: { revenue: -1 } }
    ]);

    res.json({
      success: true,
      data: {
        revenueData,
        revenueByRoomType,
        period,
        dateRange: { startDate: start, endDate: end }
      }
    });
  } catch (error) {
    console.error('Revenue analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching revenue analytics'
    });
  }
});

// @route   GET /api/analytics/occupancy
// @desc    Get occupancy analytics
// @access  Private (Admin/Staff only)
router.get('/occupancy', protect, authorize('admin', 'staff'), async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    const start = startDate ? new Date(startDate) : new Date(new Date().setDate(new Date().getDate() - 30));
    const end = endDate ? new Date(endDate) : new Date();

    // Get occupancy by room type
    const occupancyByRoomType = await Booking.aggregate([
      { $match: { status: { $in: ['confirmed', 'checked-in'] } } },
      {
        $lookup: {
          from: 'rooms',
          localField: 'room',
          foreignField: '_id',
          as: 'roomInfo'
        }
      },
      { $unwind: '$roomInfo' },
      {
        $group: {
          _id: '$roomInfo.type',
          totalRooms: { $addToSet: '$room' },
          bookedRooms: { $addToSet: '$room' },
          totalNights: { $sum: '$nights' },
          totalBookings: { $sum: 1 }
        }
      },
      {
        $project: {
          roomType: '$_id',
          totalRooms: { $size: '$totalRooms' },
          bookedRooms: { $size: '$bookedRooms' },
          totalNights: 1,
          totalBookings: 1,
          occupancyRate: {
            $multiply: [
              { $divide: [{ $size: '$bookedRooms' }, { $size: '$totalRooms' }] },
              100
            ]
          }
        }
      }
    ]);

    // Get daily occupancy
    const dailyOccupancy = await Booking.aggregate([
      { $match: { status: { $in: ['confirmed', 'checked-in'] } } },
      {
        $group: {
          _id: {
            year: { $year: '$checkIn' },
            month: { $month: '$checkIn' },
            day: { $dayOfMonth: '$checkIn' }
          },
          occupiedRooms: { $addToSet: '$room' },
          totalBookings: { $sum: 1 }
        }
      },
      {
        $project: {
          date: {
            $dateFromParts: {
              year: '$_id.year',
              month: '$_id.month',
              day: '$_id.day'
            }
          },
          occupiedRooms: { $size: '$occupiedRooms' },
          totalBookings: 1,
          occupancyRate: {
            $multiply: [
              { $divide: [{ $size: '$occupiedRooms' }, totalRooms] },
              100
            ]
          }
        }
      },
      { $sort: { date: 1 } }
    ]);

    res.json({
      success: true,
      data: {
        occupancyByRoomType,
        dailyOccupancy,
        dateRange: { startDate: start, endDate: end }
      }
    });
  } catch (error) {
    console.error('Occupancy analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching occupancy analytics'
    });
  }
});

// @route   GET /api/analytics/performance
// @desc    Get performance metrics
// @access  Private (Admin/Staff only)
router.get('/performance', protect, authorize('admin', 'staff'), async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    const start = startDate ? new Date(startDate) : new Date(new Date().setDate(new Date().getDate() - 30));
    const end = endDate ? new Date(endDate) : new Date();

    // Get top performing rooms
    const topRooms = await Booking.aggregate([
      { $match: { createdAt: { $gte: start, $lte: end }, status: { $in: ['confirmed', 'checked-in', 'checked-out'] } } },
      {
        $lookup: {
          from: 'rooms',
          localField: 'room',
          foreignField: '_id',
          as: 'roomInfo'
        }
      },
      { $unwind: '$roomInfo' },
      {
        $group: {
          _id: '$room',
          roomName: { $first: '$roomInfo.name' },
          roomType: { $first: '$roomInfo.type' },
          totalRevenue: { $sum: '$pricing.totalAmount' },
          totalBookings: { $sum: 1 },
          averageRating: { $first: '$roomInfo.ratings.average' },
          totalNights: { $sum: '$nights' }
        }
      },
      { $sort: { totalRevenue: -1 } },
      { $limit: 10 }
    ]);

    // Get cancellation rate
    const cancellationStats = await Booking.aggregate([
      { $match: { createdAt: { $gte: start, $lte: end } } },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    const totalBookings = cancellationStats.reduce((sum, stat) => sum + stat.count, 0);
    const cancelledBookings = cancellationStats.find(stat => stat._id === 'cancelled')?.count || 0;
    const cancellationRate = totalBookings > 0 ? (cancelledBookings / totalBookings) * 100 : 0;

    // Get average length of stay
    const stayStats = await Booking.aggregate([
      { $match: { createdAt: { $gte: start, $lte: end }, status: { $in: ['confirmed', 'checked-in', 'checked-out'] } } },
      {
        $group: {
          _id: null,
          averageNights: { $avg: '$nights' },
          totalNights: { $sum: '$nights' },
          bookingCount: { $sum: 1 }
        }
      }
    ]);

    // Get customer satisfaction
    const satisfactionStats = await Review.aggregate([
      { $match: { createdAt: { $gte: start, $lte: end }, 'moderation.status': 'approved' } },
      {
        $group: {
          _id: null,
          averageRating: { $avg: '$rating.overall' },
          totalReviews: { $sum: 1 },
          positiveReviews: {
            $sum: {
              $cond: [{ $gte: ['$rating.overall', 4] }, 1, 0]
            }
          }
        }
      }
    ]);

    const satisfactionRate = satisfactionStats[0]?.totalReviews > 0 
      ? (satisfactionStats[0].positiveReviews / satisfactionStats[0].totalReviews) * 100 
      : 0;

    res.json({
      success: true,
      data: {
        topRooms,
        metrics: {
          cancellationRate: Math.round(cancellationRate * 100) / 100,
          averageStay: stayStats[0]?.averageNights || 0,
          totalNights: stayStats[0]?.totalNights || 0,
          satisfactionRate: Math.round(satisfactionRate * 100) / 100,
          averageRating: satisfactionStats[0]?.averageRating || 0,
          totalReviews: satisfactionStats[0]?.totalReviews || 0
        },
        dateRange: { startDate: start, endDate: end }
      }
    });
  } catch (error) {
    console.error('Performance analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching performance analytics'
    });
  }
});

module.exports = router;
