// API Client for Sri Kumaran Castle Inn
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

class ApiClient {
  private baseURL: string

  constructor(baseURL: string = API_BASE_URL) {
    this.baseURL = baseURL
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`
    
    // Get token from localStorage
    const token = typeof window !== 'undefined' 
      ? localStorage.getItem('token') 
      : null

    const defaultHeaders = {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    }

    const config: RequestInit = {
      ...options,
      headers: {
        ...defaultHeaders,
        ...options.headers,
      },
    }

    try {
      const response = await fetch(url, config)
      
      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(errorText || `HTTP error! status: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error('API Request Error:', error)
      throw error
    }
  }

  // Auth endpoints
  async login(email: string, password: string) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
  }

  async register(userData: {
    name: string
    email: string
    password: string
    phone: string
  }) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    })
  }

  async getCurrentUser() {
    return this.request('/auth/me')
  }

  async updateProfile(userData: Partial<{
    name: string
    phone: string
  }>) {
    return this.request('/auth/me', {
      method: 'PUT',
      body: JSON.stringify(userData),
    })
  }

  async changePassword(currentPassword: string, newPassword: string) {
    return this.request('/auth/change-password', {
      method: 'POST',
      body: JSON.stringify({ currentPassword, newPassword }),
    })
  }

  // Room endpoints
  async getRooms(params?: {
    page?: number
    limit?: number
    type?: string
    minPrice?: number
    maxPrice?: number
    amenities?: string[]
    sortBy?: string
    sortOrder?: 'asc' | 'desc'
  }) {
    const searchParams = new URLSearchParams()
    
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          if (Array.isArray(value)) {
            value.forEach(v => searchParams.append(key, v))
          } else {
            searchParams.append(key, value.toString())
          }
        }
      })
    }

    const query = searchParams.toString()
    return this.request(`/rooms${query ? `?${query}` : ''}`)
  }

  async getRoom(id: string) {
    return this.request(`/rooms/${id}`)
  }

  async checkAvailability(roomId: string, checkIn: string, checkOut: string) {
    return this.request(`/rooms/${roomId}/check-availability`, {
      method: 'POST',
      body: JSON.stringify({ checkIn, checkOut }),
    })
  }

  async getFeaturedRooms() {
    return this.request('/rooms/featured')
  }

  // Booking endpoints
  async createBooking(bookingData: {
    room: string
    checkIn: string
    checkOut: string
    guests: {
      adults: number
      children?: number
    }
    guestDetails: {
      firstName: string
      lastName: string
      email: string
      phone: string
    }
    payment: {
      method: string
    }
    specialRequests?: string[]
  }) {
    return this.request('/bookings', {
      method: 'POST',
      body: JSON.stringify(bookingData),
    })
  }

  async getBookings(params?: {
    page?: number
    limit?: number
    status?: string
    checkIn?: string
    checkOut?: string
  }) {
    const searchParams = new URLSearchParams()
    
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          searchParams.append(key, value.toString())
        }
      })
    }

    const query = searchParams.toString()
    return this.request(`/bookings${query ? `?${query}` : ''}`)
  }

  async getBooking(id: string) {
    return this.request(`/bookings/${id}`)
  }

  async cancelBooking(id: string, reason?: string) {
    return this.request(`/bookings/${id}/cancel`, {
      method: 'POST',
      body: JSON.stringify({ reason }),
    })
  }

  async getUsers(params?: {
    page?: number
    limit?: number
  }) {
    const searchParams = new URLSearchParams()
    
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          searchParams.append(key, value.toString())
        }
      })
    }

    const query = searchParams.toString()
    return this.request(`/users${query ? `?${query}` : ''}`)
  }

  // Review endpoints
  async getReviews(params?: {
    page?: number
    limit?: number
    room?: string
    rating?: number
    sentiment?: string
  }) {
    const searchParams = new URLSearchParams()
    
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          searchParams.append(key, value.toString())
        }
      })
    }

    const query = searchParams.toString()
    return this.request(`/reviews${query ? `?${query}` : ''}`)
  }

  async createReview(reviewData: {
    room: string
    booking: string
    rating: {
      overall: number
      cleanliness?: number
      service?: number
      location?: number
      value?: number
    }
    title: string
    comment: string
    images?: string[]
    tags?: string[]
  }) {
    return this.request('/reviews', {
      method: 'POST',
      body: JSON.stringify(reviewData),
    })
  }

  async markReviewHelpful(id: string) {
    return this.request(`/reviews/${id}/helpful`, {
      method: 'POST',
    })
  }

  // AI endpoints
  async chatWithBot(message: string, context?: any) {
    return this.request('/ai/chatbot', {
      method: 'POST',
      body: JSON.stringify({ message, context }),
    })
  }

  async getRecommendations(params: {
    budget?: number
    guests?: number
    preferences?: string[]
    checkIn?: string
    checkOut?: string
  }) {
    return this.request('/ai/recommendations', {
      method: 'POST',
      body: JSON.stringify(params),
    })
  }

  // Contact endpoint
  async sendContactForm(formData: {
    name: string
    email: string
    phone?: string
    subject: string
    message: string
    type?: string
  }) {
    return this.request('/contact', {
      method: 'POST',
      body: JSON.stringify(formData),
    })
  }
}

// Create singleton instance
export const apiClient = new ApiClient()

// Export types
export interface Room {
  _id: string
  name: string
  type: string
  description: string
  images: string[]
  amenities: string[]
  capacity: {
    adults: number
    children: number
  }
  price: {
    base: number
    weekend?: number
    holiday?: number
  }
  availability: {
    isAvailable: boolean
    blockedDates: Array<{
      from: string
      to: string
      reason: string
    }>
  }
  ratings: {
    average: number
    count: number
  }
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface Booking {
  _id: string
  user: string
  room: Room
  checkIn: string
  checkOut: string
  guests: {
    adults: number
    children: number
  }
  guestDetails: {
    firstName: string
    lastName: string
    email: string
    phone: string
  }
  pricing: {
    basePrice: number
    weekendPrice: number
    totalPrice: number
    taxes: number
    totalAmount: number
  }
  payment: {
    method: string
    amount: number
    status: string
    transactionId?: string
    paidAt?: string
  }
  status: 'pending' | 'confirmed' | 'checked-in' | 'checked-out' | 'cancelled' | 'no-show'
  services: any[]
  timeline: Array<{
    status: string
    timestamp: string
    note?: string
    updatedBy: string
  }>
  notes: Array<{
    content: string
    addedBy: string
    addedAt: string
    isInternal: boolean
  }>
  createdAt: string
  updatedAt: string
}

export interface User {
  _id: string
  name: string
  email: string
  phone: string
  role: 'user' | 'staff' | 'admin'
  isVerified: boolean
  preferences: {
    notifications: boolean
    newsletter: boolean
    language: string
  }
  bookings: string[]
  reviews: string[]
  createdAt: string
  updatedAt: string
}

export interface Review {
  _id: string
  user: User
  room: Room
  booking: Booking
  rating: {
    overall: number
    cleanliness?: number
    service?: number
    location?: number
    value?: number
  }
  title: string
  comment: string
  images: string[]
  tags: string[]
  helpful: {
    count: number
    users: string[]
  }
  moderation: {
    status: 'pending' | 'approved' | 'rejected' | 'flagged'
    reviewedBy?: string
    reviewedAt?: string
    rejectionReason?: string
  }
  sentiment: {
    label: 'positive' | 'neutral' | 'negative'
    score: number
    confidence: number
  }
  response?: {
    content: string
    respondedBy: string
    respondedAt: string
  }
  createdAt: string
  updatedAt: string
}
