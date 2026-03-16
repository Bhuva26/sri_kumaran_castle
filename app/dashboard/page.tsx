"use client"

import { useAuth } from "@/contexts/auth-context"
import Link from "next/link"
import { AIChatbot } from "@/components/ai-chatbot"
import { SmartRecommendations } from "@/components/smart-recommendations"
import Reviews from "@/app/reviews/page"
import { Calendar, User, Home, Star, Heart, Settings, LogOut, Clock, MapPin, CreditCard, Award, Bell, Users } from "lucide-react"

export default function UserDashboard() {
  const { user } = useAuth()

  if (!user || user.role !== 'user') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-hotel-dark via-hotel-brown to-hotel-dark px-4">
        <div className="w-full max-w-md p-8 text-center bg-hotel-cream/10 backdrop-blur-sm rounded-2xl border border-hotel-gold/20">
          <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <User className="w-8 h-8 text-red-400" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-white mb-4">Access Denied</h1>
          <p className="text-white/70 mb-2">User access required</p>
          <p className="text-sm text-white/50">Please login as a regular user.</p>
        </div>
      </div>
    )
  }

  const userStats = [
    {
      title: "Total Bookings",
      value: "3",
      subtitle: "Completed stays",
      icon: Calendar,
      color: "text-hotel-gold"
    },
    {
      title: "Loyalty Points",
      value: "250",
      subtitle: "Available points",
      icon: Award,
      color: "text-hotel-gold"
    },
    {
      title: "Member Status",
      value: "Gold",
      subtitle: "Premium member",
      icon: Star,
      color: "text-hotel-gold"
    }
  ]

  const quickActions = [
    {
      title: "Book New Room",
      description: "Reserve your next stay",
      icon: Home,
      href: "/booking",
      gradient: "from-amber-600 to-orange-600"
    },
    {
      title: "View Bookings",
      description: "Your reservation history",
      icon: Calendar,
      href: "/my-bookings",
      gradient: "from-blue-600 to-indigo-600"
    },
    {
      title: "Profile Settings",
      description: "Manage your account",
      icon: Settings,
      href: "/profile",
      gradient: "from-green-600 to-emerald-600"
    },
    {
      title: "Loyalty Rewards",
      description: "View your points and rewards",
      icon: Award,
      href: "/rewards",
      gradient: "from-purple-600 to-pink-600"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-hotel-dark via-hotel-brown to-hotel-dark">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-hotel-gold/20 to-transparent"></div>
        <div className="relative z-10 px-6 py-8">
          <div className="flex justify-between items-center">
            <div>
              <p className="font-serif text-lg italic text-hotel-gold mb-2">Welcome Back</p>
              <h1 className="font-sans text-4xl font-bold uppercase tracking-[0.15em] text-white mb-2">
                {user?.name?.toUpperCase()}
              </h1>
              <p className="text-white/70">Your personal dashboard</p>
            </div>
            <div className="flex items-center gap-4">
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
        {/* User Stats */}
        <div className="grid gap-6 md:grid-cols-3 mb-12">
          {userStats.map((stat, index) => (
            <div key={index} className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-hotel-gold/20 to-transparent rounded-2xl transform translate-x-1 translate-y-1 group-hover:translate-x-2 group-hover:translate-y-2 transition-all"></div>
              <div className="relative bg-hotel-cream/10 backdrop-blur-sm rounded-2xl border border-hotel-gold/20 p-6 hover:border-hotel-gold/40 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-hotel-gold/20 rounded-xl flex items-center justify-center">
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
                <p className="text-hotel-gold font-medium mb-1">{stat.title}</p>
                <p className="text-sm text-white/60">{stat.subtitle}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Profile Information */}
          <div className="lg:col-span-1">
            <div className="bg-hotel-cream/5 backdrop-blur-sm rounded-3xl border border-hotel-gold/20 p-8">
              <div className="mb-6">
                <p className="font-serif text-lg italic text-hotel-gold mb-2">Profile</p>
                <h2 className="font-sans text-2xl font-bold uppercase tracking-[0.1em] text-white">
                  Information
                </h2>
                <div className="w-16 h-0.5 bg-hotel-gold mt-4"></div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-hotel-gold/20 rounded-lg flex items-center justify-center">
                    <User className="w-5 h-5 text-hotel-gold" />
                  </div>
                  <div>
                    <p className="text-sm text-white/60">Name</p>
                    <p className="text-white font-medium">{user?.name}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-hotel-gold/20 rounded-lg flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-hotel-gold" />
                  </div>
                  <div>
                    <p className="text-sm text-white/60">Email</p>
                    <p className="text-white font-medium">{user?.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-hotel-gold/20 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-hotel-gold" />
                  </div>
                  <div>
                    <p className="text-sm text-white/60">Member Since</p>
                    <p className="text-white font-medium">January 2026</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-hotel-gold/20 rounded-lg flex items-center justify-center">
                    <Star className="w-5 h-5 text-hotel-gold" />
                  </div>
                  <div>
                    <p className="text-sm text-white/60">Status</p>
                    <p className="text-hotel-gold font-medium">Gold Member</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions & Recent Activity */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Actions */}
            <div className="bg-hotel-cream/5 backdrop-blur-sm rounded-3xl border border-hotel-gold/20 p-8">
              <div className="mb-6">
                <p className="font-serif text-lg italic text-hotel-gold mb-2">Quick</p>
                <h2 className="font-sans text-2xl font-bold uppercase tracking-[0.1em] text-white">
                  Actions
                </h2>
                <div className="w-16 h-0.5 bg-hotel-gold mt-4"></div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {quickActions.map((action, index) => (
                  <Link
                    key={index}
                    href={action.href}
                    className="group relative overflow-hidden rounded-2xl border border-hotel-gold/20 hover:border-hotel-gold/40 transition-all"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-r ${action.gradient} opacity-0 group-hover:opacity-20 transition-opacity`}></div>
                    <div className="relative p-6 bg-hotel-cream/5 backdrop-blur-sm">
                      <div className="w-12 h-12 bg-gradient-to-r from-hotel-gold/30 to-hotel-gold/10 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <action.icon className="w-6 h-6 text-hotel-gold" />
                      </div>
                      <h3 className="font-serif text-lg font-bold text-white mb-2 group-hover:text-hotel-gold transition-colors">
                        {action.title}
                      </h3>
                      <p className="text-sm text-white/60 group-hover:text-white/80 transition-colors">
                        {action.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Recent Bookings */}
            <div className="bg-hotel-cream/5 backdrop-blur-sm rounded-3xl border border-hotel-gold/20 p-8">
              <div className="mb-6">
                <p className="font-serif text-lg italic text-hotel-gold mb-2">Recent</p>
                <h2 className="font-sans text-2xl font-bold uppercase tracking-[0.1em] text-white">
                  Bookings
                </h2>
                <div className="w-16 h-0.5 bg-hotel-gold mt-4"></div>
              </div>

              <div className="space-y-4">
                <div className="bg-hotel-cream/5 rounded-2xl border border-hotel-gold/10 p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold text-white">Deluxe Room</h4>
                      <p className="text-sm text-white/60">Feb 15-17, 2026</p>
                    </div>
                    <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs">Completed</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-white/60">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>Room 201</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>2 Guests</span>
                    </div>
                  </div>
                </div>

                <div className="bg-hotel-cream/5 rounded-2xl border border-hotel-gold/10 p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold text-white">Standard Room</h4>
                      <p className="text-sm text-white/60">Jan 28-30, 2026</p>
                    </div>
                    <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs">Completed</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-white/60">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>Room 105</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>1 Guest</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Smart Recommendations */}
        <div className="mt-8">
          <SmartRecommendations />
        </div>

        {/* Reviews Section */}
        <div className="mt-8">
          <Reviews />
        </div>
      </div>

      <AIChatbot />
    </div>
  )
}
