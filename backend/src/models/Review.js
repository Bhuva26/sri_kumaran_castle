const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User is required']
  },
  room: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Room',
    required: [true, 'Room is required']
  },
  booking: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking',
    required: [true, 'Booking is required']
  },
  rating: {
    overall: {
      type: Number,
      required: [true, 'Overall rating is required'],
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5']
    },
    cleanliness: {
      type: Number,
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5']
    },
    service: {
      type: Number,
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5']
    },
    facilities: {
      type: Number,
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5']
    },
    location: {
      type: Number,
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5']
    },
    value: {
      type: Number,
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5']
    }
  },
  title: {
    type: String,
    required: [true, 'Review title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  comment: {
    type: String,
    required: [true, 'Review comment is required'],
    trim: true,
    maxlength: [1000, 'Comment cannot exceed 1000 characters']
  },
  images: [{
    url: String,
    caption: String
  }],
  helpful: {
    count: {
      type: Number,
      default: 0
    },
    users: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }]
  },
  response: {
    content: String,
    respondedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    respondedAt: Date
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  isPublic: {
    type: Boolean,
    default: true
  },
  sentiment: {
    score: {
      type: Number,
      min: -1,
      max: 1
    },
    label: {
      type: String,
      enum: ['positive', 'neutral', 'negative']
    },
    confidence: {
      type: Number,
      min: 0,
      max: 1
    }
  },
  tags: [{
    type: String,
    enum: [
      'clean', 'comfortable', 'spacious', 'modern', 'traditional',
      'quiet', 'noisy', 'friendly-staff', 'helpful-staff', 'poor-service',
      'good-location', 'remote-location', 'good-value', 'expensive',
      'well-maintained', 'needs-upgrade', 'great-amenities', 'limited-amenities',
      'excellent-food', 'poor-food', 'fast-checkin', 'slow-checkin'
    ]
  }],
  moderation: {
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'flagged'],
      default: 'approved'
    },
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    reviewedAt: Date,
    rejectionReason: String
  }
}, {
  timestamps: true
});

// Index for efficient queries
reviewSchema.index({ room: 1, 'moderation.status': 1 });
reviewSchema.index({ user: 1 });
reviewSchema.index({ booking: 1 }, { unique: true });
reviewSchema.index({ 'rating.overall': -1 });
reviewSchema.index({ createdAt: -1 });

// Pre-save middleware to calculate average rating
reviewSchema.pre('save', function(next) {
  if (this.isModified('rating')) {
    const ratings = [
      this.rating.cleanliness || this.rating.overall,
      this.rating.service || this.rating.overall,
      this.rating.facilities || this.rating.overall,
      this.rating.location || this.rating.overall,
      this.rating.value || this.rating.overall
    ];
    
    this.rating.average = ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length;
  }
  next();
});

// Post-save middleware to update room ratings
reviewSchema.post('save', async function() {
  if (this.isModified('rating.overall') && this.moderation.status === 'approved') {
    const Room = mongoose.model('Room');
    await Room.updateRatings(this.room);
  }
});

// Post-remove middleware to update room ratings
reviewSchema.post('remove', async function() {
  const Room = mongoose.model('Room');
  await Room.updateRatings(this.room);
});

// Method to mark review as helpful
reviewSchema.methods.markHelpful = function(userId) {
  if (!this.helpful.users.includes(userId)) {
    this.helpful.users.push(userId);
    this.helpful.count += 1;
    return this.save();
  }
  return Promise.resolve(this);
};

// Method to add response from hotel
reviewSchema.methods.addResponse = function(content, respondedBy) {
  this.response = {
    content,
    respondedBy,
    respondedAt: new Date()
  };
  return this.save();
};

// Static method to get review statistics
reviewSchema.statics.getStatistics = function(roomId = null) {
  const matchStage = roomId ? { room: roomId, 'moderation.status': 'approved' } : { 'moderation.status': 'approved' };
  
  return this.aggregate([
    { $match: matchStage },
    {
      $group: {
        _id: null,
        totalReviews: { $sum: 1 },
        averageRating: { $avg: '$rating.overall' },
        ratingDistribution: {
          $push: '$rating.overall'
        },
        sentimentBreakdown: {
          $push: '$sentiment.label'
        }
      }
    },
    {
      $addFields: {
        ratingCounts: {
          5: { $size: { $filter: { input: '$ratingDistribution', cond: { $eq: ['$$this', 5] } } } },
          4: { $size: { $filter: { input: '$ratingDistribution', cond: { $eq: ['$$this', 4] } } } },
          3: { $size: { $filter: { input: '$ratingDistribution', cond: { $eq: ['$$this', 3] } } } },
          2: { $size: { $filter: { input: '$ratingDistribution', cond: { $eq: ['$$this', 2] } } } },
          1: { $size: { $filter: { input: '$ratingDistribution', cond: { $eq: ['$$this', 1] } } } }
        },
        sentimentCounts: {
          positive: { $size: { $filter: { input: '$sentimentBreakdown', cond: { $eq: ['$$this', 'positive'] } } } },
          neutral: { $size: { $filter: { input: '$sentimentBreakdown', cond: { $eq: ['$$this', 'neutral'] } } } },
          negative: { $size: { $filter: { input: '$sentimentBreakdown', cond: { $eq: ['$$this', 'negative'] } } } }
        }
      }
    }
  ]);
};

module.exports = mongoose.model('Review', reviewSchema);
