# Sri Kumaran Castle Inn - API Documentation

## Overview

This document provides comprehensive API documentation for the Sri Kumaran Castle Inn Hotel Booking System. The API follows RESTful principles and uses JSON for data exchange.

## Base URL

```
https://api.srikumaran.com/v1
```

## Authentication

All API endpoints require authentication using JWT tokens.

### Authentication Endpoints

#### POST /auth/login
Login to the system and receive JWT token.

**Request Body:**
```json
{
  "email": "admin@hotel.com",
  "password": "admin123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhZG1pbmNvIn0...",
  "user": {
    "id": "1",
    "name": "Admin User",
    "email": "admin@hotel.com",
    "role": "admin"
  },
  "expiresIn": "24h"
}
```

#### POST /auth/register
Register a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john.doe@example.com",
  "password": "securePassword123",
  "role": "user"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "2",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "role": "user"
  }
}
```

#### POST /auth/logout
Logout the current user and invalidate the token.

**Headers:**
```
Authorization: Bearer <JWT_TOKEN>
```

**Response:**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

## Rooms API

#### GET /rooms
Get all available rooms with filtering options.

**Query Parameters:**
- `page` (optional): Page number for pagination
- `limit` (optional): Number of rooms per page
- `type` (optional): Filter by room type (standard, deluxe, suite)
- `minPrice` (optional): Minimum price filter
- `maxPrice` (optional): Maximum price filter
- `available` (optional): Filter by availability (true/false)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "name": "Standard Room",
      "type": "standard",
      "price": 1500,
      "capacity": 2,
      "amenities": ["AC", "Wi-Fi", "TV"],
      "images": ["https://example.com/image1.jpg"],
      "available": true,
      "description": "Comfortable room with essential amenities",
      "features": ["City View", "Work Desk"]
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "totalPages": 3
  }
}
```

#### GET /rooms/:id
Get details of a specific room.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Standard Room",
    "type": "standard",
    "price": 1500,
    "capacity": 2,
    "amenities": ["AC", "Wi-Fi", "TV"],
    "images": ["https://example.com/image1.jpg"],
    "available": true,
    "description": "Comfortable room with essential amenities",
    "features": ["City View", "Work Desk"],
    "reviews": {
      "average": 4.2,
      "count": 128
    }
  }
}
```

#### POST /rooms (Admin Only)
Create a new room (Admin access required).

**Request Body:**
```json
{
  "name": "Premium Suite",
  "type": "suite",
  "price": 8000,
  "capacity": 4,
  "amenities": ["AC", "Wi-Fi", "TV", "Mini Bar", "Kitchen"],
  "description": "Luxurious suite with premium amenities",
  "features": ["Ocean View", "Balcony", "Living Room"],
  "images": ["https://example.com/image1.jpg"]
}
```

#### PUT /rooms/:id (Admin Only)
Update an existing room.

**Request Body:**
```json
{
  "name": "Updated Standard Room",
  "price": 1800,
  "capacity": 2,
  "amenities": ["AC", "Wi-Fi", "TV", "Mini Bar"],
  "available": true
}
```

#### DELETE /rooms/:id (Admin Only)
Delete a room.

**Response:**
```json
{
  "success": true,
  "message": "Room deleted successfully"
}
```

## Bookings API

#### GET /bookings
Get all bookings with filtering options.

**Query Parameters:**
- `page` (optional): Page number for pagination
- `limit` (optional): Number of bookings per page
- `status` (optional): Filter by status (confirmed, pending, cancelled)
- `userId` (optional): Filter by user ID
- `roomId` (optional): Filter by room ID
- `checkIn` (optional): Filter by check-in date
- `checkOut` (optional): Filter by check-out date

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "userId": "2",
      "roomId": "1",
      "roomName": "Deluxe Room",
      "checkIn": "2026-02-25",
      "checkOut": "2026-02-27",
      "guests": 2,
      "totalAmount": 5000,
      "status": "confirmed",
      "createdAt": "2026-02-19T10:30:00Z",
      "guest": {
        "name": "Jane Doe",
        "email": "jane.doe@example.com",
        "phone": "+91 9876543210"
      }
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 45,
    "totalPages": 5
  }
}
```

#### POST /bookings
Create a new booking.

**Request Body:**
```json
{
  "roomId": "1",
  "checkIn": "2026-02-25",
  "checkOut": "2026-02-27",
  "guests": 2,
  "guest": {
    "name": "John Doe",
    "email": "john.doe@example.com",
    "phone": "+91 9876543210"
  },
  "specialRequests": "Early check-in requested"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "123",
    "bookingId": "BK20260225001",
    "roomId": "1",
    "roomName": "Deluxe Room",
    "checkIn": "2026-02-25",
    "checkOut": "2026-02-27",
    "totalAmount": 5000,
    "status": "confirmed",
    "createdAt": "2026-02-19T10:30:00Z"
  },
  "message": "Booking created successfully"
}
```

#### PUT /bookings/:id
Update an existing booking.

**Request Body:**
```json
{
  "checkIn": "2026-02-26",
  "checkOut": "2026-02-28",
  "guests": 3,
  "specialRequests": "Late check-out requested"
}
```

#### DELETE /bookings/:id
Cancel a booking.

**Response:**
```json
{
  "success": true,
  "message": "Booking cancelled successfully"
}
```

## Users API

#### GET /users
Get all users with filtering options (Admin only).

**Query Parameters:**
- `page` (optional): Page number for pagination
- `limit` (optional): Number of users per page
- `role` (optional): Filter by role (admin, staff, user)
- `status` (optional): Filter by status (active, inactive)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "name": "John Doe",
      "email": "john.doe@example.com",
      "role": "admin",
      "status": "active",
      "createdAt": "2026-01-15T08:30:00Z",
      "lastLogin": "2026-02-19T09:30:00Z",
      "bookings": 12,
      "profile": {
        "phone": "+91 9876543210",
        "address": "123 Main St, Chennai"
      }
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "totalPages": 5
  }
}
```

#### GET /users/me
Get current user profile.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "role": "user",
    "profile": {
      "phone": "+91 9876543210",
      "address": "123 Main St, Chennai",
      "preferences": {
        "notifications": true,
        "newsletter": false
      }
    },
    "bookings": [
      {
        "id": "123",
        "roomId": "1",
        "roomName": "Deluxe Room",
        "checkIn": "2026-02-25",
        "checkOut": "2026-02-27",
        "status": "confirmed"
      }
    ]
  }
}
```

#### PUT /users/:id
Update user profile.

**Request Body:**
```json
{
  "name": "Updated Name",
  "profile": {
    "phone": "+91 9876543210",
    "address": "456 Park Ave, Chennai"
  }
}
```

## Reviews API

#### GET /reviews
Get all reviews with filtering options.

**Query Parameters:**
- `page` (optional): Page number for pagination
- `limit` (optional): Number of reviews per page
- `roomId` (optional): Filter by room ID
- `rating` (optional): Filter by rating (1-5)
- `sentiment` (optional): Filter by sentiment (positive, negative, neutral)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "userId": "2",
      "roomId": "1",
      "roomName": "Deluxe Room",
      "rating": 5,
      "title": "Excellent Stay!",
      "content": "Amazing experience at Sri Kumaran Castle Inn...",
      "sentiment": "positive",
      "helpful": 24,
      "verified": true,
      "createdAt": "2026-02-18T14:30:00Z",
      "guest": {
        "name": "Jane Doe",
        "email": "jane.doe@example.com"
      }
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 89,
    "totalPages": 9
  }
}
```

#### POST /reviews
Create a new review.

**Request Body:**
```json
{
  "roomId": "1",
  "rating": 5,
  "title": "Excellent Stay!",
  "content": "Amazing experience at Sri Kumaran Castle Inn...",
  "sentiment": "positive"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "456",
    "roomId": "1",
    "rating": 5,
    "title": "Excellent Stay!",
    "content": "Amazing experience at Sri Kumaran Castle Inn...",
    "createdAt": "2026-02-19T10:30:00Z"
  },
  "message": "Review created successfully"
}
```

## Analytics API

#### GET /analytics/revenue
Get revenue analytics data.

**Query Parameters:**
- `period` (optional): Time period (7d, 30d, 90d, 1y)
- `startDate` (optional): Start date for custom range
- `endDate` (optional): End date for custom range

**Response:**
```json
{
  "success": true,
  "data": {
    "totalRevenue": 450000,
    "growth": 12.5,
    "bySource": {
      "rooms": 320000,
      "dining": 80000,
      "services": 30000,
      "other": 20000
    },
    "monthly": [
      {
        "month": "Jan",
        "revenue": 38000,
        "expenses": 28000,
        "profit": 10000
      },
      {
        "month": "Feb",
        "revenue": 45000,
        "expenses": 32000,
        "profit": 13000
      }
    ]
  }
}
```

#### GET /analytics/occupancy
Get occupancy analytics data.

**Response:**
```json
{
  "success": true,
  "data": {
    "current": 78,
    "target": 85,
    "byFloor": {
      "1st Floor": 82,
      "2nd Floor": 75,
      "3rd Floor": 77
    },
    "daily": [
      {
        "date": "2026-02-19",
        "rate": 75
      },
      {
        "date": "2026-02-20",
        "rate": 78
      }
    ]
  }
}
```

## Error Handling

All API endpoints return consistent error responses:

### Error Response Format
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": {
      "field": "email",
      "issue": "Invalid email format"
    }
  }
}
```

### HTTP Status Codes
- `200 OK`: Request successful
- `201 Created`: Resource created successfully
- `400 Bad Request`: Invalid request data
- `401 Unauthorized`: Invalid or missing authentication
- `403 Forbidden`: Insufficient permissions
- `404 Not Found`: Resource not found
- `429 Too Many Requests`: Rate limit exceeded
- `500 Internal Server Error`: Server error

## Rate Limiting

API requests are rate-limited to prevent abuse:

- **100 requests per minute** per IP
- **1000 requests per hour** per IP
- **10000 requests per day** per IP

Rate limit headers are included in responses:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1640995200
```

## Webhooks

Configure webhooks to receive real-time notifications:

### Supported Webhook Events
- `booking.created`: New booking created
- `booking.cancelled`: Booking cancelled
- `booking.modified`: Booking modified
- `user.registered`: New user registered
- `review.created`: New review submitted

### Webhook Configuration
```json
{
  "url": "https://your-webhook-url.com/endpoint",
  "events": ["booking.created", "booking.cancelled"],
  "secret": "webhook_secret_key",
  "active": true
}
```

## SDKs & Libraries

### JavaScript/TypeScript
```bash
npm install @srikumaran/api-client
```

### Python
```bash
pip install srikumaran-api-client
```

### PHP
```bash
composer require srikumaran/api-client
```

## Testing

### Postman Collection
A complete Postman collection is available for testing all API endpoints.

### Sandbox Environment
Test your integration in our sandbox environment:
```
https://api-sandbox.srikumaran.com/v1
```

## Support

For API support and questions:
- Email: api-support@srikumaran.com
- Documentation: https://docs.srikumaran.com/api
- Status Page: https://status.srikumaran.com

## Changelog

### Version 1.0.0
- Initial API release
- Core endpoints for rooms, bookings, users, reviews
- Authentication system
- Basic analytics endpoints

### Version 1.1.0 (Planned)
- Advanced analytics endpoints
- Webhook support
- Enhanced filtering options
- Performance optimizations

---

*Last Updated: February 19, 2026*
