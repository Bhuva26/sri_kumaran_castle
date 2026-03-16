"use client"

import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import Link from "next/link"
import { BarChart3, TrendingUp, DollarSign, Users, Calendar, Star, Home, LogOut, Bell, ArrowUp, ArrowDown } from "lucide-react"

export default function AdminAnalyticsPage() {
  const { user } = useAuth()
  const [timeRange, setTimeRange] = useState('30days')

  const stats = {
    totalRevenue: 45000,
    totalBookings: 45,
    totalUsers: 128,
    occupancyRate: 78,
    averageRating: 4.5
  }

  const revenueData = [
    { month: 'Jan', revenue: 32000 },
    { month: 'Feb', revenue: 38000 },
    { month: 'Mar', revenue: 45000 },
    { month: 'Apr', revenue: 42000 },
    { month: 'May', revenue: 48000 },
    { month: 'Jun', revenue: 52000 }
  ]

  const bookingData = [
    { day: 'Mon', bookings: 12 },
    { day: 'Tue', bookings: 15 },
    { day: 'Wed', bookings: 18 },
    { day: 'Thu', bookings: 14 },
    { day: 'Fri', bookings: 22 },
    { day: 'Sat', bookings: 28 },
    { day: 'Sun', bookings: 25 }
  ]

  const roomTypeData = [
    { type: 'Standard', bookings: 15, percentage: 33 },
    { type: 'Deluxe', bookings: 18, percentage: 40 },
    { type: 'Premier', bookings: 8, percentage: 18 },
    { type: 'Family Suite', bookings: 4, percentage: 9 }
  ]

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-hotel-dark via-hotel-brown to-hotel-dark px-4">
        <div className="w-full max-w-md p-8 text-center bg-hotel-cream/10 backdrop-blur-sm rounded-2xl border border-hotel-gold/20">
          <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <BarChart3 className="w-8 h-8 text-red-400" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-white mb-4">Access Denied</h1>
          <p className="text-white/70 mb-2">Admin access required</p>
          <p className="text-sm text-white/50">Please login as an administrator.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-hotel-dark via-hotel-brown to-hotel-dark">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-hotel-gold/20 to-transparent"></div>
        <div className="relative z-10 px-6 py-8">
          <div className="flex justify-between items-center">
            <div>
              <p className="font-serif text-lg italic text-hotel-gold mb-2">Analytics</p>
              <h1 className="font-sans text-4xl font-bold uppercase tracking-[0.15em] text-white mb-2">
                INSIGHTS
              </h1>
              <p className="text-white/70">Hotel performance and business metrics</p>
            </div>
            <div className="flex items-center gap-4">
              <select 
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="bg-hotel-cream/20 text-hotel-gold border border-hotel-gold/30 rounded-lg px-4 py-2 focus:outline-none focus:border-hotel-gold"
              >
                <option value="7days">Last 7 Days</option>
                <option value="30days">Last 30 Days</option>
                <option value="90days">Last 90 Days</option>
                <option value="1year">Last Year</option>
              </select>
              <Link 
                href="/"
                className="flex items-center gap-2 bg-hotel-cream/20 text-hotel-gold px-4 py-2 rounded-lg hover:bg-hotel-cream/30 transition-all"
              >
                <Home className="w-4 h-4" />
                Home
              </Link>
              <button className="w-10 h-10 bg-hotel-gold/20 rounded-full flex items-center justify-center text-hotel-gold hover:bg-hotel-gold/30 transition-colors">
                <Bell className="w-5 h-5" />
              </button>
              <button 
                onClick={() => {
                  localStorage.removeItem('token')
                  window.location.href = '/login'
                }}
                className="flex items-center gap-2 bg-hotel-gold text-white px-6 py-3 rounded-lg hover:bg-hotel-gold/90 transition-all"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 px-6 pb-12">
        {/* Stats Overview */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5 mb-12">
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-hotel-gold/20 to-transparent rounded-2xl transform translate-x-1 translate-y-1 group-hover:translate-x-2 group-hover:translate-y-2 transition-all"></div>
            <div className="relative bg-hotel-cream/10 backdrop-blur-sm rounded-2xl border border-hotel-gold/20 p-6 hover:border-hotel-gold/40 transition-all">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-hotel-gold/20 rounded-xl flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-hotel-gold" />
                </div>
                <div className="flex items-center text-green-400">
                  <ArrowUp className="w-4 h-4" />
                  <span className="text-sm">12%</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">₹{stats.totalRevenue.toLocaleString()}</h3>
              <p className="text-hotel-gold font-medium mb-1">Total Revenue</p>
              <p className="text-sm text-white/60">Last 30 days</p>
            </div>
          </div>

          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-hotel-gold/20 to-transparent rounded-2xl transform translate-x-1 translate-y-1 group-hover:translate-x-2 group-hover:translate-y-2 transition-all"></div>
            <div className="relative bg-hotel-cream/10 backdrop-blur-sm rounded-2xl border border-hotel-gold/20 p-6 hover:border-hotel-gold/40 transition-all">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-hotel-gold/20 rounded-xl flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-hotel-gold" />
                </div>
                <div className="flex items-center text-green-400">
                  <ArrowUp className="w-4 h-4" />
                  <span className="text-sm">8%</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">{stats.totalBookings}</h3>
              <p className="text-hotel-gold font-medium mb-1">Total Bookings</p>
              <p className="text-sm text-white/60">Confirmed reservations</p>
            </div>
          </div>

          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-hotel-gold/20 to-transparent rounded-2xl transform translate-x-1 translate-y-1 group-hover:translate-x-2 group-hover:translate-y-2 transition-all"></div>
            <div className="relative bg-hotel-cream/10 backdrop-blur-sm rounded-2xl border border-hotel-gold/20 p-6 hover:border-hotel-gold/40 transition-all">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-hotel-gold/20 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-hotel-gold" />
                </div>
                <div className="flex items-center text-green-400">
                  <ArrowUp className="w-4 h-4" />
                  <span className="text-sm">15%</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">{stats.totalUsers}</h3>
              <p className="text-hotel-gold font-medium mb-1">Total Users</p>
              <p className="text-sm text-white/60">Registered guests</p>
            </div>
          </div>

          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-hotel-gold/20 to-transparent rounded-2xl transform translate-x-1 translate-y-1 group-hover:translate-x-2 group-hover:translate-y-2 transition-all"></div>
            <div className="relative bg-hotel-cream/10 backdrop-blur-sm rounded-2xl border border-hotel-gold/20 p-6 hover:border-hotel-gold/40 transition-all">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-hotel-gold/20 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-hotel-gold" />
                </div>
                <div className="flex items-center text-red-400">
                  <ArrowDown className="w-4 h-4" />
                  <span className="text-sm">3%</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">{stats.occupancyRate}%</h3>
              <p className="text-hotel-gold font-medium mb-1">Occupancy Rate</p>
              <p className="text-sm text-white/60">Average occupancy</p>
            </div>
          </div>

          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-hotel-gold/20 to-transparent rounded-2xl transform translate-x-1 translate-y-1 group-hover:translate-x-2 group-hover:translate-y-2 transition-all"></div>
            <div className="relative bg-hotel-cream/10 backdrop-blur-sm rounded-2xl border border-hotel-gold/20 p-6 hover:border-hotel-gold/40 transition-all">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-hotel-gold/20 rounded-xl flex items-center justify-center">
                  <Star className="w-6 h-6 text-hotel-gold" />
                </div>
                <div className="flex items-center text-green-400">
                  <ArrowUp className="w-4 h-4" />
                  <span className="text-sm">5%</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">{stats.averageRating}</h3>
              <p className="text-hotel-gold font-medium mb-1">Average Rating</p>
              <p className="text-sm text-white/60">Guest satisfaction</p>
            </div>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Revenue Chart */}
          <div className="bg-hotel-cream/5 backdrop-blur-sm rounded-3xl border border-hotel-gold/20 p-8">
            <div className="mb-6">
              <p className="font-serif text-lg italic text-hotel-gold mb-2">Revenue</p>
              <h2 className="font-sans text-2xl font-bold uppercase tracking-[0.1em] text-white">
                Trends
              </h2>
              <div className="w-16 h-0.5 bg-hotel-gold mt-4"></div>
            </div>

            <div className="space-y-4">
              {revenueData.map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-12 text-sm text-white/60">{item.month}</div>
                  <div className="flex-1 bg-hotel-cream/10 rounded-full h-8 relative overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-hotel-gold/60 to-hotel-gold rounded-full flex items-center justify-end pr-3"
                      style={{ width: `${(item.revenue / 52000) * 100}%` }}
                    >
                      <span className="text-xs text-white font-medium">₹{(item.revenue / 1000).toFixed(0)}k</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bookings Chart */}
          <div className="bg-hotel-cream/5 backdrop-blur-sm rounded-3xl border border-hotel-gold/20 p-8">
            <div className="mb-6">
              <p className="font-serif text-lg italic text-hotel-gold mb-2">Weekly</p>
              <h2 className="font-sans text-2xl font-bold uppercase tracking-[0.1em] text-white">
                Bookings
              </h2>
              <div className="w-16 h-0.5 bg-hotel-gold mt-4"></div>
            </div>

            <div className="space-y-4">
              {bookingData.map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-12 text-sm text-white/60">{item.day}</div>
                  <div className="flex-1 bg-hotel-cream/10 rounded-full h-8 relative overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-500/60 to-blue-500 rounded-full flex items-center justify-end pr-3"
                      style={{ width: `${(item.bookings / 28) * 100}%` }}
                    >
                      <span className="text-xs text-white font-medium">{item.bookings}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Room Type Distribution */}
          <div className="bg-hotel-cream/5 backdrop-blur-sm rounded-3xl border border-hotel-gold/20 p-8">
            <div className="mb-6">
              <p className="font-serif text-lg italic text-hotel-gold mb-2">Room</p>
              <h2 className="font-sans text-2xl font-bold uppercase tracking-[0.1em] text-white">
                Distribution
              </h2>
              <div className="w-16 h-0.5 bg-hotel-gold mt-4"></div>
            </div>

            <div className="space-y-4">
              {roomTypeData.map((item, index) => (
                <div key={index} className="bg-hotel-cream/5 rounded-2xl p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-white font-medium">{item.type}</span>
                    <span className="text-hotel-gold font-medium">{item.bookings} bookings</span>
                  </div>
                  <div className="bg-hotel-cream/10 rounded-full h-3 relative overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-purple-500/60 to-purple-500 rounded-full"
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                  <div className="text-right mt-1">
                    <span className="text-xs text-white/60">{item.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="bg-hotel-cream/5 backdrop-blur-sm rounded-3xl border border-hotel-gold/20 p-8">
            <div className="mb-6">
              <p className="font-serif text-lg italic text-hotel-gold mb-2">Key</p>
              <h2 className="font-sans text-2xl font-bold uppercase tracking-[0.1em] text-white">
                Metrics
              </h2>
              <div className="w-16 h-0.5 bg-hotel-gold mt-4"></div>
            </div>

            <div className="grid gap-6">
              <div className="bg-hotel-cream/5 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-white font-semibold">Average Daily Rate</h4>
                    <p className="text-sm text-white/60">Per room revenue</p>
                  </div>
                  <div className="text-2xl font-bold text-hotel-gold">₹3,200</div>
                </div>
                <div className="flex items-center text-green-400 text-sm">
                  <ArrowUp className="w-4 h-4 mr-1" />
                  <span>8% from last month</span>
                </div>
              </div>

              <div className="bg-hotel-cream/5 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-white font-semibold">RevPAR</h4>
                    <p className="text-sm text-white/60">Revenue per available room</p>
                  </div>
                  <div className="text-2xl font-bold text-hotel-gold">₹2,496</div>
                </div>
                <div className="flex items-center text-green-400 text-sm">
                  <ArrowUp className="w-4 h-4 mr-1" />
                  <span>5% from last month</span>
                </div>
              </div>

              <div className="bg-hotel-cream/5 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-white font-semibold">Guest Satisfaction</h4>
                    <p className="text-sm text-white/60">Overall rating score</p>
                  </div>
                  <div className="text-2xl font-bold text-hotel-gold">4.5/5</div>
                </div>
                <div className="flex items-center text-green-400 text-sm">
                  <ArrowUp className="w-4 h-4 mr-1" />
                  <span>0.2 from last month</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
