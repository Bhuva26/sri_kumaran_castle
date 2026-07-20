const express = require('express');
const { body, validationResult } = require('express-validator');
const Room = require('../models/Room');
const Booking = require('../models/Booking');
const { protect, optionalAuth } = require('../middleware/auth');

const router = express.Router();

// AI Chatbot responses based on keywords
const chatbotResponses = {
  greetings: [
    "Welcome to Sri Kumaran Castle Inn! How can I help you today?",
    "Hello! I'm here to assist you with your hotel booking needs.",
    "Hi there! What can I help you with regarding our hotel services?"
  ],
  availability: [
    "I can help you check room availability. Could you please tell me your check-in and check-out dates?",
    "To check availability, I'll need your preferred dates and number of guests.",
    "Let me help you find available rooms. When are you planning to stay?"
  ],
  pricing: [
    "Our room prices start from ₹2000 per night for Standard rooms. Would you like to know about specific room types?",
    "We offer various room types with different pricing. Standard: ₹2000, Deluxe: ₹3500, Premier: ₹5000 per night.",
    "Pricing varies by room type and season. Would you like me to check rates for your specific dates?"
  ],
  amenities: [
    "We offer amenities like WiFi, AC, TV, room service, swimming pool, gym, and more. What specific amenity are you interested in?",
    "Our hotel features include free WiFi, air conditioning, restaurant, bar, swimming pool, fitness center, and 24/7 room service.",
    "We provide comprehensive amenities including high-speed WiFi, satellite TV, mini-bar, safe, and premium bathroom facilities."
  ],
  booking: [
    "I can help you make a booking! Please provide your check-in date, check-out date, and number of guests.",
    "To book a room, I'll need your travel dates and preferences. Would you like to proceed?",
    "I can assist with your booking. What are your preferred dates and room type?"
  ],
  cancellation: [
    "You can cancel your booking up to 24 hours before check-in for a full refund. Would you like me to help with a cancellation?",
    "Our cancellation policy allows free cancellation up to 24 hours before check-in. After that, charges may apply.",
    "For cancellations, please provide your booking ID. We offer flexible cancellation policies."
  ],
  location: [
    "Sri Kumaran Castle Inn is located in the heart of Thiruchengode, easily accessible from major transportation hubs.",
    "We're conveniently located in Thiruchengode with easy access to local attractions and business centers.",
    "Our hotel is situated in a prime location in Thiruchengode, offering both convenience and tranquility."
  ],
  contact: [
    "You can reach us at +91-1234567890 or email us at info@kumarancastle.com. We're available 24/7.",
    "For immediate assistance, call us at +91-1234567890. For inquiries, email info@kumarancastle.com.",
    "Contact our front desk at +91-1234567890 or use our website's contact form for non-urgent matters."
  ],
  fallback: [
    "I'm here to help! Could you please rephrase your question or choose from: booking, availability, pricing, amenities, or contact information?",
    "I'd be happy to assist you. You can ask me about room availability, pricing, bookings, amenities, or our hotel services.",
    "Let me help you better. You can inquire about: room types, prices, availability, booking process, or hotel facilities."
  ]
};

// Helper function to detect intent from user message
function detectIntent(message) {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return 'greetings';
  }
  if (lowerMessage.includes('available') || lowerMessage.includes('vacant') || lowerMessage.includes('free')) {
    return 'availability';
  }
  if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('rate') || lowerMessage.includes('₹')) {
    return 'pricing';
  }
  if (lowerMessage.includes('amenit') || lowerMessage.includes('facilit') || lowerMessage.includes('wifi') || lowerMessage.includes('pool')) {
    return 'amenities';
  }
  if (lowerMessage.includes('book') || lowerMessage.includes('reserve') || lowerMessage.includes('reservation')) {
    return 'booking';
  }
  if (lowerMessage.includes('cancel') || lowerMessage.includes('refund')) {
    return 'cancellation';
  }
  if (lowerMessage.includes('location') || lowerMessage.includes('address') || lowerMessage.includes('where')) {
    return 'location';
  }
  if (lowerMessage.includes('contact') || lowerMessage.includes('phone') || lowerMessage.includes('email') || lowerMessage.includes('call')) {
    return 'contact';
  }
  
  return 'fallback';
}

// Helper function to extract room type from message
function extractRoomType(message) {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('standard')) return 'standard';
  if (lowerMessage.includes('deluxe')) return 'deluxe';
  if (lowerMessage.includes('premier')) return 'premier';
  if (lowerMessage.includes('suite')) return 'suite';
  if (lowerMessage.includes('family')) return 'family';
  
  return null;
}

// Helper function to extract dates from message
function extractDates(message) {
  const lowerMessage = message.toLowerCase();
  const dateRegex = /(\d{1,2}[-/]\d{1,2}[-/]\d{2,4}|\d{4}[-/]\d{1,2}[-/]\d{1,2})/g;
  const dates = lowerMessage.match(dateRegex);
  
  return dates || [];
}

// Helper function to extract number of guests
function extractGuests(message) {
  const lowerMessage = message.toLowerCase();
  const guestRegex = /(\d+)\s*(guest|person|adult|people)/;
  const match = lowerMessage.match(guestRegex);
  
  return match ? parseInt(match[1]) : null;
}

// @route   POST /api/ai/chatbot
// @desc    AI Chatbot for customer service
// @access  Public (with optional auth)
router.post('/chatbot', optionalAuth, [
  body('message').trim().isLength({ min: 1, max: 500 }).withMessage('Message must be between 1 and 500 characters')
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

    const { message, context = {} } = req.body;
    const intent = detectIntent(message);
    const roomType = extractRoomType(message);
    const dates = extractDates(message);
    const guests = extractGuests(message);

    let response = '';
    let suggestions = [];
    let data = null;

    // Generate response based on intent
    switch (intent) {
      case 'greetings':
        response = chatbotResponses.greetings[Math.floor(Math.random() * chatbotResponses.greetings.length)];
        suggestions = ['Check Availability', 'Room Pricing', 'Book Now', 'Amenities'];
        break;

      case 'availability':
        if (dates.length >= 2) {
          try {
            const availableRooms = await Room.findAvailableRooms(dates[0], dates[1], guests || 1, roomType);
            response = `I found ${availableRooms.length} rooms available for your dates. Here are the options:`;
            data = {
              rooms: availableRooms.slice(0, 3), // Show top 3
              checkIn: dates[0],
              checkOut: dates[1],
              guests: guests || 1
            };
            suggestions = ['View All Rooms', 'Book Now', 'Change Dates'];
          } catch (error) {
            console.error('Chatbot availability lookup error:', error);
            response = "I'm having trouble checking availability right now. Please try again or call our front desk.";
            suggestions = ['Try Again', 'Call Front Desk'];
          }
        } else {
          response = chatbotResponses.availability[Math.floor(Math.random() * chatbotResponses.availability.length)];
          suggestions = ['Check Availability', 'View Rooms'];
        }
        break;

      case 'pricing':
        if (roomType) {
          try {
            const rooms = await Room.find({ type: roomType, isActive: true }).sort({ 'price.base': 1 }).limit(1);
            if (rooms.length > 0) {
              const room = rooms[0];
              response = `Our ${roomType} rooms start from ₹${room.price.base} per night. Prices vary based on season and availability.`;
              data = { roomType, basePrice: room.price.base, room };
              suggestions = ['Check Availability', 'Book Now', 'View Room Details'];
            } else {
              response = `I don't have pricing information for ${roomType} rooms. Would you like to know about other room types?`;
              suggestions = ['Standard Rooms', 'Deluxe Rooms', 'All Room Types'];
            }
          } catch (error) {
            console.error('Chatbot pricing lookup error:', error);
            response = "I'm having trouble retrieving pricing information. Please try again later.";
          }
        } else {
          response = chatbotResponses.pricing[Math.floor(Math.random() * chatbotResponses.pricing.length)];
          data = {
            roomTypes: [
              { type: 'standard', price: 2000 },
              { type: 'deluxe', price: 3500 },
              { type: 'premier', price: 5000 },
              { type: 'suite', price: 8000 }
            ]
          };
          suggestions = ['Standard Rooms', 'Deluxe Rooms', 'Premier Rooms', 'Suites'];
        }
        break;

      case 'amenities':
        response = chatbotResponses.amenities[Math.floor(Math.random() * chatbotResponses.amenities.length)];
        data = {
          amenities: [
            'Free High-Speed WiFi',
            'Air Conditioning',
            'LED TV with Cable',
            'Mini Bar',
            'Room Safe',
            '24/7 Room Service',
            'Swimming Pool',
            'Fitness Center',
            'Restaurant & Bar',
            'Free Parking',
            'Business Center',
            'Spa Services'
          ]
        };
        suggestions = ['View Rooms', 'Book Now', 'Contact Us'];
        break;

      case 'booking':
        if (req.user) {
          response = "I can help you make a booking! Please provide your check-in date, check-out date, and number of guests.";
          if (dates.length >= 2 && guests) {
            response = `Great! I have your dates and guest count. Let me check availability for ${guests} guests from ${dates[0]} to ${dates[1]}.`;
            suggestions = ['Check Availability', 'View Rooms', 'Complete Booking'];
          } else {
            suggestions = ['Check Availability', 'View Rooms', 'Login Required'];
          }
        } else {
          response = "To make a booking, I'll need you to login first. Would you like to proceed to login?";
          suggestions = ['Login', 'Browse Rooms', 'Create Account'];
        }
        break;

      case 'cancellation':
        if (req.user) {
          response = chatbotResponses.cancellation[Math.floor(Math.random() * chatbotResponses.cancellation.length)];
          suggestions = ['View My Bookings', 'Cancel Booking', 'Contact Support'];
        } else {
          response = "To manage your bookings, please login to your account first.";
          suggestions = ['Login', 'Create Account', 'Contact Support'];
        }
        break;

      case 'location':
        response = chatbotResponses.location[Math.floor(Math.random() * chatbotResponses.location.length)];
        data = {
          address: "Sri Kumaran Castle Inn, Thiruchengode, Tamil Nadu",
          coordinates: { lat: 11.4846, lng: 77.8946 },
          landmarks: ["Near Bus Stand", "Close to Railway Station", "City Center"]
        };
        suggestions = ['Get Directions', 'Contact Us', 'Book Now'];
        break;

      case 'contact':
        response = chatbotResponses.contact[Math.floor(Math.random() * chatbotResponses.contact.length)];
        data = {
          phone: '+91-1234567890',
          email: 'info@kumarancastle.com',
          address: 'Sri Kumaran Castle Inn, Thiruchengode, Tamil Nadu',
          hours: '24/7'
        };
        suggestions = ['Call Now', 'Email Us', 'Visit Hotel'];
        break;

      default:
        response = chatbotResponses.fallback[Math.floor(Math.random() * chatbotResponses.fallback.length)];
        suggestions = ['Check Availability', 'Room Pricing', 'Book Now', 'Contact Us'];
    }

    res.json({
      success: true,
      data: {
        response,
        suggestions,
        data,
        intent,
        timestamp: new Date().toISOString(),
        sessionId: req.sessionID || 'anonymous'
      }
    });
  } catch (error) {
    console.error('Chatbot error:', error);
    res.status(500).json({
      success: false,
      message: 'Chatbot service temporarily unavailable',
      data: {
        response: "I'm experiencing some technical difficulties. Please try again later or call our front desk at +91-1234567890.",
        suggestions: ['Try Again', 'Call Front Desk', 'Contact Support']
      }
    });
  }
});

// @route   POST /api/ai/recommendations
// @desc    AI Room Recommendation System
// @access  Public (with optional auth)
router.post('/recommendations', optionalAuth, [
  body('budget').optional().isNumeric().withMessage('Budget must be a number'),
  body('guests').optional().isInt({ min: 1, max: 10 }).withMessage('Guests must be between 1 and 10'),
  body('preferences').optional().isArray().withMessage('Preferences must be an array'),
  body('checkIn').optional().isISO8601().withMessage('Invalid check-in date'),
  body('checkOut').optional().isISO8601().withMessage('Invalid check-out date')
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

    const { budget, guests = 1, preferences = [], checkIn, checkOut } = req.body;

    // Build recommendation query
    let query = {
      isActive: true,
      'availability.isAvailable': true,
      'capacity.adults': { $gte: guests }
    };

    // Filter by budget
    if (budget) {
      query['price.base'] = { $lte: budget };
    }

    // Filter by preferences (amenities)
    if (preferences.length > 0) {
      query.amenities = { $in: preferences };
    }

    // Get rooms
    let rooms = await Room.find(query)
      .populate('createdBy', 'name')
      .sort({ 'ratings.average': -1, 'price.base': 1 })
      .limit(10);

    // Filter by availability if dates provided
    if (checkIn && checkOut) {
      rooms = rooms.filter(room => 
        room.isAvailableForDates(checkIn, checkOut)
      );
    }

    // AI-based scoring and ranking
    const scoredRooms = rooms.map(room => {
      let score = 0;
      let reasons = [];

      // Rating score (40% weight)
      score += (room.ratings.average / 5) * 40;
      if (room.ratings.average >= 4.5) {
        reasons.push('Highly rated by guests');
      }

      // Price score (30% weight) - lower is better
      const maxPrice = Math.max(...rooms.map(r => r.price.base));
      const priceScore = ((maxPrice - room.price.base) / maxPrice) * 30;
      score += priceScore;
      if (room.price.base <= (budget || maxPrice * 0.7)) {
        reasons.push('Great value for money');
      }

      // Capacity match (20% weight)
      const capacityScore = Math.min(room.capacity.adults / guests, 1) * 20;
      score += capacityScore;
      if (room.capacity.adults === guests) {
        reasons.push('Perfect size for your group');
      }

      // Preferences match (10% weight)
      let preferenceScore = 0;
      if (preferences.length > 0) {
        const matchedPreferences = preferences.filter(pref => 
          room.amenities.includes(pref)
        );
        preferenceScore = (matchedPreferences.length / preferences.length) * 10;
        if (matchedPreferences.length === preferences.length) {
          reasons.push('Matches all your preferences');
        }
      }
      score += preferenceScore;

      return {
        ...room.toObject(),
        recommendationScore: Math.round(score),
        recommendationReasons: reasons,
        isRecommended: score >= 70
      };
    });

    // Sort by recommendation score
    scoredRooms.sort((a, b) => b.recommendationScore - a.recommendationScore);

    // Categorize recommendations
    const topRecommendations = scoredRooms.filter(room => room.isRecommended).slice(0, 3);
    const otherOptions = scoredRooms.filter(room => !room.isRecommended).slice(0, 3);

    res.json({
      success: true,
      data: {
        recommendations: {
          top: topRecommendations,
          other: otherOptions,
          total: scoredRooms.length
        },
        criteria: {
          budget,
          guests,
          preferences,
          checkIn,
          checkOut
        },
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Recommendations error:', error);
    res.status(500).json({
      success: false,
      message: 'Error generating recommendations'
    });
  }
});

// @route   GET /api/ai/sentiment/analyze
// @desc    Analyze sentiment of review text (for admin use)
// @access  Private (Admin/Staff only)
router.post('/sentiment/analyze', protect, require('express-validator').body('text').trim().isLength({ min: 1 }).withMessage('Text is required'), async (req, res) => {
  try {
    const { text } = req.body;
    
    // Simple sentiment analysis (in production, you'd use a proper NLP service)
    const positiveWords = ['good', 'great', 'excellent', 'amazing', 'wonderful', 'fantastic', 'perfect', 'love', 'best', 'nice', 'comfortable', 'clean', 'friendly', 'helpful'];
    const negativeWords = ['bad', 'terrible', 'awful', 'horrible', 'worst', 'hate', 'disgusting', 'dirty', 'rude', 'uncomfortable', 'poor', 'slow', 'expensive'];
    
    const words = text.toLowerCase().split(/\s+/);
    const positiveCount = words.filter(word => positiveWords.includes(word)).length;
    const negativeCount = words.filter(word => negativeWords.includes(word)).length;
    const totalSentimentWords = positiveCount + negativeCount;
    
    let sentiment = 'neutral';
    let score = 0;
    let confidence = 0;
    
    if (totalSentimentWords > 0) {
      score = (positiveCount - negativeCount) / totalSentimentWords;
      confidence = Math.min(totalSentimentWords / 10, 1); // Confidence based on number of sentiment words
      
      if (score > 0.1) {
        sentiment = 'positive';
      } else if (score < -0.1) {
        sentiment = 'negative';
      }
    }
    
    res.json({
      success: true,
      data: {
        sentiment,
        score: Math.round(score * 100) / 100,
        confidence: Math.round(confidence * 100) / 100,
        analysis: {
          positiveWords: positiveCount,
          negativeWords: negativeCount,
          totalWords: words.length
        }
      }
    });
  } catch (error) {
    console.error('Sentiment analysis error:', error);
    res.status(500).json({
      success: false,
      message: 'Error analyzing sentiment'
    });
  }
});

module.exports = router;
