"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"
import { Menu, X, Home, Calendar, User, CreditCard, MapPin, Phone, Star, Settings, Bell, ChevronRight } from "lucide-react"
import { MobileLayout } from "@/components/mobile-layout"

export default function MobileAppPage() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState("home")
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const [upcomingBookings] = useState([
    {
      id: "1",
      roomType: "Deluxe Room",
      checkIn: "2026-02-25",
      checkOut: "2026-02-27",
      status: "confirmed",
      price: 5000
    },
    {
      id: "2",
      roomType: "Family Suite",
      checkIn: "2026-03-05",
      checkOut: "2026-03-08",
      status: "confirmed",
      price: 8000
    }
  ])

  const [quickActions] = useState([
    { id: "1", title: "Book Room", icon: "🏠", color: "bg-blue-500" },
    { id: "2", title: "Check In", icon: "📋", color: "bg-green-500" },
    { id: "3", title: "Room Service", icon: "🔧", color: "bg-orange-500" },
    { id: "4", title: "Dining", icon: "🍽️", color: "bg-purple-500" },
    { id: "5", title: "Contact", icon: "📞", color: "bg-red-500" },
    { id: "6", title: "Profile", icon: "👤", color: "bg-gray-500" }
  ])

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-600 mb-4">Login Required</h1>
          <p className="text-gray-500 mb-4">Please login to access the mobile app experience</p>
          <button
            onClick={() => window.location.href = "/login"}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Login
          </button>
        </div>
      </div>
    )
  }

  useEffect(() => {
    // Simulate mobile app experience
    if (activeTab === "home") {
      document.title = "Sri Kumaran Castle Inn - Mobile"
    } else if (activeTab === "bookings") {
      document.title = "My Bookings - Mobile App"
    } else if (activeTab === "services") {
      document.title = "Services - Mobile App"
    } else if (activeTab === "profile") {
      document.title = "My Profile - Mobile App"
    }
  }, [activeTab])

  return (
    <MobileLayout>
      {/* Mobile Header */}
      <div className="bg-white shadow-sm">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-hotel-gold rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">SK</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">Sri Kumaran</h1>
              <p className="text-sm text-gray-600">Castle Inn</p>
            </div>
          </div>
          
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 rounded-md hover:bg-gray-100"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="bg-white border-t">
        <div className="flex justify-around p-2">
          {["home", "bookings", "services", "profile"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
                activeTab === tab 
                  ? "bg-hotel-gold text-white" 
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {tab === "home" && <Home className="h-6 w-6" />}
              {tab === "bookings" && <Calendar className="h-6 w-6" />}
              {tab === "services" && <Bell className="h-6 w-6" />}
              {tab === "profile" && <User className="h-6 w-6" />}
              <span className="text-xs mt-1">
                {tab === "home" && "Home"}
                {tab === "bookings" && "Bookings"}
                {tab === "services" && "Services"}
                {tab === "profile" && "Profile"}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Content */}
      <div className="flex-1 overflow-y-auto bg-gray-50">
        {/* Home Tab */}
        {activeTab === "home" && (
          <div className="p-6">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome, {user?.name}!</h2>
              <p className="text-gray-600">Your home away from home</p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-semibold mb-4">Quick Book</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                    <span className="text-sm text-gray-600">Check-in</span>
                    <span className="text-lg font-bold text-blue-600">Feb 25</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                    <span className="text-sm text-gray-600">Check-out</span>
                    <span className="text-lg font-bold text-blue-600">Feb 27</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                    <span className="text-sm text-gray-600">Guests</span>
                    <span className="text-lg font-bold text-green-600">2</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                    <span className="text-sm text-gray-600">Room</span>
                    <span className="text-lg font-bold text-green-600">Deluxe</span>
                  </div>
                </div>
                <button className="w-full bg-hotel-gold text-white py-3 rounded-lg hover:bg-hotel-gold/90">
                  Book Now
                </button>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-semibold mb-4">Your Stay</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                    <MapPin className="h-5 w-5 text-gray-600" />
                    <div>
                      <div className="text-sm font-medium">Room 205</div>
                      <div className="text-xs text-gray-500">Deluxe Room</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                    <Calendar className="h-5 w-5 text-gray-600" />
                    <div>
                      <div className="text-sm font-medium">2 nights</div>
                      <div className="text-xs text-gray-500">Feb 25-27</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                    <Star className="h-5 w-5 text-yellow-500" />
                    <div>
                      <div className="text-sm font-medium">4.8</div>
                      <div className="text-xs text-gray-500">Excellent</div>
                    </div>
                  </div>
                </div>
                <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
                  Manage Booking
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Bookings Tab */}
        {activeTab === "bookings" && (
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">My Bookings</h2>
            <div className="space-y-4">
              {upcomingBookings.map((booking) => (
                <div key={booking.id} className="bg-white p-6 rounded-lg shadow-sm">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold">{booking.roomType}</h3>
                      <div className="text-sm text-gray-600">
                        {booking.checkIn} - {booking.checkOut}
                      </div>
                      <div className="text-2xl font-bold text-hotel-gold">₹{booking.price}</div>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs ${
                      booking.status === 'confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {booking.status}
                    </div>
                  </div>
                  <button className="mt-4 w-full bg-hotel-gold text-white py-2 rounded hover:bg-hotel-gold/90">
                    View Details
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Services Tab */}
        {activeTab === "services" && (
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Hotel Services</h2>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="text-center mb-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Phone className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold">Front Desk</h3>
                  <p className="text-sm text-gray-600">24/7 Service</p>
                </div>
                <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
                  Call Now
                </button>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="text-center mb-4">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Bell className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-lg font-semibold">Room Service</h3>
                  <p className="text-sm text-gray-600">Housekeeping & Maintenance</p>
                </div>
                <button className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700">
                  Request Service
                </button>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="text-center mb-4">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CreditCard className="h-8 w-8 text-purple-600" />
                  </div>
                  <h3 className="text-lg font-semibold">Dining</h3>
                  <p className="text-sm text-gray-600">Restaurant & Room Service</p>
                </div>
                <button className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700">
                  Order Room Service
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === "profile" && (
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">My Profile</h2>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center">
                  <User className="h-10 w-10 text-gray-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">{user?.name}</h3>
                  <p className="text-sm text-gray-600">{user?.email}</p>
                  <p className="text-sm text-gray-600">Member since January 2026</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-600">Total Bookings</span>
                  <span className="text-lg font-bold text-hotel-gold">12</span>
                </div>
                <div className="flex justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-600">Loyalty Points</span>
                  <span className="text-lg font-bold text-hotel-gold">2,450</span>
                </div>
                <div className="flex justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-600">Member Status</span>
                  <span className="text-lg font-bold text-green-600">Gold</span>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <button className="w-full bg-hotel-gold text-white py-3 rounded-lg hover:bg-hotel-gold/90">
                  Edit Profile
                </button>
                <button className="w-full bg-gray-600 text-white py-3 rounded-lg hover:bg-gray-700">
                  Settings
                </button>
                <button className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700">
                  Logout
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
          <div className="flex justify-around">
            {quickActions.map((action) => (
              <button
                key={action.id}
                onClick={() => alert(`${action.title} - Mobile App Feature`)}
                className={`flex flex-col items-center gap-2 p-3 rounded-lg ${action.color} text-white hover:opacity-90`}
              >
                <action.icon className="h-6 w-6" />
                <span className="text-xs">{action.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </MobileLayout>
  )
}
