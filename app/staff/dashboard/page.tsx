"use client"

import { useAuth } from "@/contexts/auth-context"
import Link from "next/link"
import { AIChatbot } from "@/components/ai-chatbot"
import { Clock, Users, Calendar, CheckCircle, AlertCircle, Home, Settings, LogOut, Bell, TrendingUp, Award, Coffee } from "lucide-react"

export default function StaffDashboard() {
  const { user } = useAuth()

  if (!user || user.role !== 'staff') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-hotel-dark via-hotel-brown to-hotel-dark px-4">
        <div className="w-full max-w-md p-8 text-center bg-hotel-cream/10 backdrop-blur-sm rounded-2xl border border-hotel-gold/20">
          <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Settings className="w-8 h-8 text-red-400" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-white mb-4">Access Denied</h1>
          <p className="text-white/70 mb-2">You don't have permission to access this page.</p>
          <p className="text-sm text-white/50">Please login as staff.</p>
        </div>
      </div>
    )
  }

  const staffStats = [
    {
      title: "Today's Check-ins",
      value: "8",
      subtitle: "Completed today",
      icon: CheckCircle,
      color: "text-hotel-gold"
    },
    {
      title: "Pending Tasks",
      value: "3",
      subtitle: "Awaiting action",
      icon: Clock,
      color: "text-hotel-gold"
    },
    {
      title: "Guest Issues",
      value: "2",
      subtitle: "Need attention",
      icon: AlertCircle,
      color: "text-hotel-gold"
    },
    {
      title: "Shift Hours",
      value: "6.5",
      subtitle: "Hours worked today",
      icon: Clock,
      color: "text-hotel-gold"
    }
  ]

  const quickActions = [
    {
      title: "Room Status",
      description: "Update room availability",
      icon: Home,
      href: "/staff/room-status",
      gradient: "from-amber-600 to-orange-600"
    },
    {
      title: "Attendance",
      description: "Mark your attendance",
      icon: CheckCircle,
      href: "/staff/attendance",
      gradient: "from-green-600 to-emerald-600"
    },
    {
      title: "Tasks",
      description: "View assigned tasks",
      icon: Clock,
      href: "/staff/tasks",
      gradient: "from-blue-600 to-indigo-600"
    },
    {
      title: "Leave Request",
      description: "Apply for leave",
      icon: Calendar,
      href: "/staff/leave",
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
              <p className="font-serif text-lg italic text-hotel-gold mb-2">Staff Portal</p>
              <h1 className="font-sans text-4xl font-bold uppercase tracking-[0.15em] text-white mb-2">
                DASHBOARD
              </h1>
              <p className="text-white/70">Welcome back, {user?.name}</p>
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
        {/* Staff Stats */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-12">
          {staffStats.map((stat, index) => (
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

        {/* Quick Actions */}
        <div className="bg-hotel-cream/5 backdrop-blur-sm rounded-3xl border border-hotel-gold/20 p-8">
          <div className="mb-8">
            <p className="font-serif text-lg italic text-hotel-gold mb-2">Quick</p>
            <h2 className="font-sans text-3xl font-bold uppercase tracking-[0.1em] text-white">
              Actions
            </h2>
            <div className="w-16 h-0.5 bg-hotel-gold mt-4"></div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {quickActions.map((action, index) => (
              <Link
                key={index}
                href={action.href}
                className="group relative overflow-hidden rounded-2xl border border-hotel-gold/20 hover:border-hotel-gold/40 transition-all"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${action.gradient} opacity-0 group-hover:opacity-20 transition-opacity`}></div>
                <div className="relative p-6 bg-hotel-cream/5 backdrop-blur-sm">
                  <div className="w-14 h-14 bg-gradient-to-r from-hotel-gold/30 to-hotel-gold/10 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <action.icon className="w-7 h-7 text-hotel-gold" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-white mb-2 group-hover:text-hotel-gold transition-colors">
                    {action.title}
                  </h3>
                  <p className="text-sm text-white/60 group-hover:text-white/80 transition-colors">
                    {action.description}
                  </p>
                  <div className="mt-4 flex items-center text-hotel-gold text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Access
                    <div className="w-0 group-hover:w-8 h-0.5 bg-hotel-gold ml-2 transition-all"></div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Today's Schedule */}
        <div className="mt-8 bg-hotel-cream/5 backdrop-blur-sm rounded-3xl border border-hotel-gold/20 p-8">
          <div className="mb-6">
            <p className="font-serif text-lg italic text-hotel-gold mb-2">Today's</p>
            <h2 className="font-sans text-3xl font-bold uppercase tracking-[0.1em] text-white">
              Schedule
            </h2>
            <div className="w-16 h-0.5 bg-hotel-gold mt-4"></div>
          </div>

          <div className="space-y-4">
            <div className="bg-hotel-cream/5 rounded-2xl border border-hotel-gold/10 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Morning Shift</h4>
                    <p className="text-sm text-white/60">6:00 AM - 2:00 PM</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs">Active</span>
              </div>
            </div>

            <div className="bg-hotel-cream/5 rounded-2xl border border-hotel-gold/10 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                    <Coffee className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Break Time</h4>
                    <p className="text-sm text-white/60">12:00 PM - 12:30 PM</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs">Upcoming</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AIChatbot />
    </div>
  )
}
