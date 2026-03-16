# Sri Kumaran Castle Inn - Backend API

A comprehensive hotel booking system backend built with Node.js, Express, and MongoDB, featuring AI-powered chatbot, room recommendations, and advanced analytics.

## 🚀 Features

### Core Functionality
- **Multi-role Authentication** (Admin, Staff, User)
- **Room Management** with availability checking
- **Booking System** with dynamic pricing
- **Review & Rating System** with sentiment analysis
- **Contact Form** with email notifications

### AI Features
- **Smart Chatbot** for customer service
- **Room Recommendation Engine** with ML-based scoring
- **Sentiment Analysis** for reviews
- **Dynamic Pricing** based on demand

### Admin Features
- **Analytics Dashboard** with comprehensive metrics
- **Revenue Tracking** and reporting
- **Occupancy Analysis** and performance metrics
- **User Management** with role-based access

## 📋 Prerequisites

- Node.js 16+ 
- MongoDB 4.4+
- npm or yarn

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd hotel-booking-system/backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your configuration:
   ```env
   # Server Configuration
   NODE_ENV=development
   PORT=5000
   FRONTEND_URL=http://localhost:3000

   # Database
   MONGODB_URI=mongodb://localhost:27017/hotel-booking

   # JWT Secret
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_EXPIRE=7d

   # Email Configuration
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password

   # AI Configuration
   OPENAI_API_KEY=your-openai-api-key
   ```

4. **Start MongoDB**
   ```bash
   # For MongoDB installed locally
   mongod
   
   # Or using Docker
   docker run -d -p 27017:27017 --name mongodb mongo
   ```

5. **Run the server**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/           # Configuration files
│   ├── controllers/      # Route controllers
│   ├── middleware/       # Custom middleware
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── utils/           # Utility functions
│   └── server.js        # Server entry point
├── .env.example         # Environment variables template
├── package.json         # Dependencies and scripts
└── README.md           # This file
```

## 🔗 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/me` - Update profile
- `POST /api/auth/change-password` - Change password

### Rooms
- `GET /api/rooms` - Get all rooms with filtering
- `GET /api/rooms/:id` - Get single room
- `POST /api/rooms` - Create room (Admin/Staff)
- `PUT /api/rooms/:id` - Update room (Admin/Staff)
- `DELETE /api/rooms/:id` - Delete room (Admin)
- `POST /api/rooms/:id/check-availability` - Check availability

### Bookings
- `GET /api/bookings` - Get bookings (filtered by role)
- `GET /api/bookings/:id` - Get single booking
- `POST /api/bookings` - Create booking
- `PUT /api/bookings/:id/status` - Update booking status
- `POST /api/bookings/:id/cancel` - Cancel booking
- `POST /api/bookings/:id/payment` - Update payment

### AI Features
- `POST /api/ai/chatbot` - AI chatbot
- `POST /api/ai/recommendations` - Room recommendations
- `POST /api/ai/sentiment/analyze` - Sentiment analysis

### Reviews
- `GET /api/reviews` - Get reviews
- `POST /api/reviews` - Create review
- `PUT /api/reviews/:id` - Update review
- `POST /api/reviews/:id/helpful` - Mark as helpful

### Analytics (Admin/Staff)
- `GET /api/analytics/dashboard` - Dashboard analytics
- `GET /api/analytics/revenue` - Revenue analytics
- `GET /api/analytics/occupancy` - Occupancy analytics
- `GET /api/analytics/performance` - Performance metrics

### Contact
- `POST /api/contact` - Send contact form
- `GET /api/contact/messages` - Get messages (Admin/Staff)

## 🔐 Authentication & Authorization

### JWT Tokens
- Include token in Authorization header: `Bearer <token>`
- Tokens expire after 7 days (configurable)

### User Roles
- **Admin**: Full access to all features
- **Staff**: Access to bookings, rooms, analytics
- **User**: Access to own bookings and reviews

### Protected Routes
All routes except authentication endpoints require valid JWT token. Use the `protect` middleware for authentication and `authorize` middleware for role-based access.

## 🤖 AI Features

### Chatbot
The AI chatbot provides:
- Room availability checking
- Pricing information
- Booking assistance
- General hotel information
- 24/7 customer support

### Room Recommendations
ML-based recommendation system considering:
- User preferences
- Budget constraints
- Guest capacity
- Historical ratings
- Real-time availability

### Sentiment Analysis
Automatic analysis of review text:
- Positive/Negative/Neutral classification
- Confidence scoring
- Keyword extraction

## 📊 Analytics Dashboard

Comprehensive analytics including:
- **Revenue Metrics**: Daily/monthly revenue trends
- **Occupancy Rates**: Room utilization analysis
- **Booking Statistics**: Status breakdown and trends
- **Performance Metrics**: Top rooms, cancellation rates
- **Customer Satisfaction**: Review analysis and ratings

## 🏗️ Database Schema

### Users
- Personal information and preferences
- Role-based permissions
- Booking and review history

### Rooms
- Detailed room information
- Pricing (base, weekend, holiday)
- Availability management
- Amenities and images

### Bookings
- Complete booking lifecycle
- Payment tracking
- Guest details and preferences
- Status timeline

### Reviews
- Multi-criteria ratings
- Sentiment analysis
- Moderation workflow
- Response management

## 🔧 Development

### Scripts
```bash
npm run dev      # Start development server with nodemon
npm start        # Start production server
npm test         # Run tests
```

### Environment Variables
Key environment variables:
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - JWT signing secret
- `EMAIL_USER` - Email for notifications
- `OPENAI_API_KEY` - AI features (optional)

## 🚀 Deployment

### Production Setup
1. Set `NODE_ENV=production`
2. Configure production database
3. Set up proper CORS origins
4. Configure email service
5. Set up reverse proxy (nginx)
6. Enable HTTPS

### Docker Support
```bash
# Build image
docker build -t hotel-booking-backend .

# Run container
docker run -p 5000:5000 --env-file .env hotel-booking-backend
```

## 🧪 Testing

```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage
```

## 📝 API Documentation

### Response Format
All API responses follow this format:
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    // Response data
  }
}
```

### Error Handling
```json
{
  "success": false,
  "message": "Error description",
  "errors": [] // Validation errors if applicable
}
```

### Pagination
List endpoints support pagination:
```json
{
  "data": {
    "items": [],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 100,
      "pages": 10
    }
  }
}
```

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Rate limiting
- CORS protection
- Input validation
- SQL injection prevention
- XSS protection

## 📧 Email Templates

The system includes:
- Contact form notifications
- Booking confirmations
- Password reset emails
- Review notifications

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Email: info@kumarancastle.com
- Phone: +91-1234567890
- Documentation: Check API endpoints above

---

**Built with ❤️ for Sri Kumaran Castle Inn**
