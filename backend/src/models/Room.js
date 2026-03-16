const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Room name is required'],
    trim: true,
    maxlength: [100, 'Room name cannot exceed 100 characters']
  },
  type: {
    type: String,
    required: [true, 'Room type is required'],
    enum: ['standard', 'deluxe', 'premier', 'suite', 'family'],
    lowercase: true
  },
  description: {
    type: String,
    required: [true, 'Room description is required'],
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  price: {
    base: {
      type: Number,
      required: [true, 'Base price is required'],
      min: [0, 'Price cannot be negative']
    },
    weekend: {
      type: Number,
      default: function() {
        return Math.round(this.base * 1.2); // 20% higher on weekends
      }
    },
    holiday: {
      type: Number,
      default: function() {
        return Math.round(this.base * 1.5); // 50% higher on holidays
      }
    }
  },
  capacity: {
    adults: {
      type: Number,
      required: [true, 'Adult capacity is required'],
      min: [1, 'Minimum 1 adult required'],
      max: [10, 'Maximum 10 adults allowed']
    },
    children: {
      type: Number,
      default: 0,
      max: [5, 'Maximum 5 children allowed']
    }
  },
  size: {
    type: Number,
    required: [true, 'Room size is required'],
    min: [100, 'Room size must be at least 100 sq ft']
  },
  bedType: {
    type: String,
    required: [true, 'Bed type is required'],
    enum: ['single', 'double', 'queen', 'king', 'twin', 'sofa-cum-bed']
  },
  amenities: [{
    type: String,
    enum: [
      'wifi', 'ac', 'tv', 'minibar', 'safe', 'balcony', 'kitchen',
      'washing-machine', 'refrigerator', 'microwave', 'geyser', 'wardrobe',
      'study-table', 'sofa', 'dining-table', 'parking', 'pool-access',
      'gym-access', 'spa-access', 'room-service', 'breakfast-included'
    ]
  }],
  images: [{
    url: {
      type: String,
      required: true
    },
    alt: {
      type: String,
      default: ''
    },
    isPrimary: {
      type: Boolean,
      default: false
    }
  }],
  availability: {
    isAvailable: {
      type: Boolean,
      default: true
    },
    blockedDates: [{
      from: Date,
      to: Date,
      reason: {
        type: String,
        enum: ['maintenance', 'booking', 'blocked'],
        default: 'booking'
      }
    }],
    minimumStay: {
      type: Number,
      default: 1,
      min: [1, 'Minimum stay must be at least 1 day']
    },
    maximumStay: {
      type: Number,
      default: 30,
      max: [365, 'Maximum stay cannot exceed 365 days']
    }
  },
  location: {
    floor: {
      type: Number,
      required: [true, 'Floor number is required']
    },
    wing: {
      type: String,
      enum: ['north', 'south', 'east', 'west', 'central'],
      default: 'central'
    },
    roomNumber: {
      type: String,
      required: [true, 'Room number is required'],
      unique: true
    }
  },
  views: {
    type: [String],
    enum: ['garden', 'pool', 'city', 'mountain', 'sea', 'courtyard'],
    default: ['courtyard']
  },
  accessibility: {
    wheelchairAccessible: {
      type: Boolean,
      default: false
    },
    hearingAccessible: {
      type: Boolean,
      default: false
    },
    visualAids: {
      type: Boolean,
      default: false
    }
  },
  policies: {
    checkIn: {
      type: String,
      default: '12:00 PM'
    },
    checkOut: {
      type: String,
      default: '11:00 AM'
    },
    cancellationPolicy: {
      type: String,
      enum: ['flexible', 'moderate', 'strict'],
      default: 'moderate'
    },
    petFriendly: {
      type: Boolean,
      default: false
    },
    smokingAllowed: {
      type: Boolean,
      default: false
    }
  },
  ratings: {
    average: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    count: {
      type: Number,
      default: 0
    }
  },
  bookings: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking'
  }],
  reviews: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Review'
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Created by is required']
  },
  lastUpdatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
},
  {
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Created by is required']
  }
}, {
  timestamps: true
});

// Index for efficient queries
// roomSchema.index({ type: 1, 'availability.isAvailable': 1 });
// roomSchema.index({ 'price.base': 1 });
// roomSchema.index({ 'ratings.average': -1 });
// roomSchema.index({ 'location.roomNumber': 1 }, { unique: true });

// Method to check availability for given dates
roomSchema.methods.isAvailableForDates = function(checkIn, checkOut) {
  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);
  
  // Check if any blocked dates overlap with the requested dates
  return !this.availability.blockedDates.some(blocked => {
    return (checkInDate < new Date(blocked.to)) && (checkOutDate > new Date(blocked.from));
  });
};

// Method to calculate price for given dates
roomSchema.methods.calculatePrice = function(checkIn, checkOut, guests = 1) {
  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);
  const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));
  
  let totalPrice = 0;
  let currentDate = new Date(checkInDate);
  
  for (let i = 0; i < nights; i++) {
    const dayOfWeek = currentDate.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6; // Sunday or Saturday
    const isHoliday = false; // You can implement holiday checking logic here
    
    if (isHoliday) {
      totalPrice += this.price.holiday;
    } else if (isWeekend) {
      totalPrice += this.price.weekend;
    } else {
      totalPrice += this.price.base;
    }
    
    currentDate.setDate(currentDate.getDate() + 1);
  }
  
  return {
    totalPrice,
    pricePerNight: this.price.base,
    weekendPrice: this.price.weekend,
    holidayPrice: this.price.holiday,
    nights,
    breakdown: {
      base: this.price.base * nights,
      weekendSurcharge: (this.price.weekend - this.price.base) * nights,
      holidaySurcharge: 0 // Calculate based on actual holidays
    }
  };
};

// Static method to find available rooms
roomSchema.statics.findAvailableRooms = function(checkIn, checkOut, guests = 1, roomType = null) {
  const query = {
    'availability.isAvailable': true,
    isActive: true,
    'capacity.adults': { $gte: guests }
  };
  
  if (roomType) {
    query.type = roomType;
  }
  
  return this.find(query)
    .then(rooms => {
      return rooms.filter(room => room.isAvailableForDates(checkIn, checkOut));
    });
};

module.exports = mongoose.model('Room', roomSchema);
