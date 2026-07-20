const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Middleware to protect routes
const protect = async (req, res, next) => {
  try {
    let token;

    // Get token from header
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    // Check if token exists
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. No token provided.'
      });
    }

    try {
      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // Get user from token
      const user = await User.findById(decoded.id);
      
      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Token is valid but user not found.'
        });
      }

      // Add user to request object
      req.user = user;
      next();
    } catch (jwtError) {
      return res.status(401).json({
        success: false,
        message: 'Token is not valid.'
      });
    }
  } catch (error) {
    console.error('Auth middleware error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error in authentication.'
    });
  }
};

// Middleware to authorize by role
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. User not authenticated.'
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Insufficient permissions.'
      });
    }

    next();
  };
};

// Middleware to check if user owns the resource
const authorizeOwner = (resourceField = 'user') => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. User not authenticated.'
      });
    }

    // Admin can access any resource
    if (req.user.role === 'admin') {
      return next();
    }

    // Staff can access resources they created or all bookings
    if (req.user.role === 'staff' && req.route.path.includes('/bookings')) {
      return next();
    }

    // Check if user owns the resource
    const resourceId = req.params.id || req.body[resourceField];
    if (resourceId && resourceId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. You can only access your own resources.'
      });
    }

    next();
  };
};

// Middleware to check if user is verified
const requireVerification = (req, res, next) => {
  if (!req.user.isVerified) {
    return res.status(403).json({
      success: false,
      message: 'Email verification required. Please verify your email address.'
    });
  }
  next();
};

// Factory for middleware that loads a user-owned resource and authorizes access.
// Admins and staff can access any resource; regular users only their own.
// The loaded document is attached to req[reqKey] for downstream handlers.
const authorizeResourceAccess = ({
  modelName,
  paramKeys,
  reqKey,
  resourceLabel
}) => async (req, res, next) => {
  try {
    const Model = require(`../models/${modelName}`);
    const resourceId = paramKeys.map((key) => req.params[key]).find(Boolean);

    const resource = await Model.findById(resourceId).populate('user');

    if (!resource) {
      return res.status(404).json({
        success: false,
        message: `${resourceLabel} not found.`
      });
    }

    // Admin and staff can access any resource
    if (req.user.role === 'admin' || req.user.role === 'staff') {
      req[reqKey] = resource;
      return next();
    }

    // User can only access their own resources
    if (resource.user._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: `Access denied. You can only access your own ${reqKey}s.`
      });
    }

    req[reqKey] = resource;
    next();
  } catch (error) {
    console.error(`${resourceLabel} authorization error:`, error);
    res.status(500).json({
      success: false,
      message: `Server error in ${reqKey} authorization.`
    });
  }
};

// Middleware to check if booking belongs to user
const authorizeBookingAccess = authorizeResourceAccess({
  modelName: 'Booking',
  paramKeys: ['id', 'bookingId'],
  reqKey: 'booking',
  resourceLabel: 'Booking'
});

// Middleware to check if review belongs to user
const authorizeReviewAccess = authorizeResourceAccess({
  modelName: 'Review',
  paramKeys: ['id', 'reviewId'],
  reqKey: 'review',
  resourceLabel: 'Review'
});

// Optional authentication middleware (doesn't fail if no token)
const optionalAuth = async (req, res, next) => {
  try {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (token) {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id);
        
        if (user) {
          req.user = user;
        }
      } catch (jwtError) {
        // Token is invalid, but we don't fail the request
        console.log('Invalid token in optional auth:', jwtError.message);
      }
    }

    next();
  } catch (error) {
    console.error('Optional auth middleware error:', error);
    next(); // Don't fail the request
  }
};

module.exports = {
  protect,
  authorize,
  authorizeOwner,
  requireVerification,
  authorizeBookingAccess,
  authorizeReviewAccess,
  optionalAuth
};
