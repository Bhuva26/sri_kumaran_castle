"use client"

import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import Link from "next/link"
import { Bell, Mail, Settings, Home, LogOut, CheckCircle, XCircle, Send, Clock, Users, AlertTriangle, MessageSquare } from "lucide-react"

export default function AdminNotificationsPage() {
  const { user } = useAuth()

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-hotel-dark via-hotel-brown to-hotel-dark px-4">
        <div className="w-full max-w-md p-8 text-center bg-hotel-cream/10 backdrop-blur-sm rounded-2xl border border-hotel-gold/20">
          <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Bell className="w-8 h-8 text-red-400" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-white mb-4">Access Denied</h1>
          <p className="text-white/70 mb-2">Admin access required</p>
          <p className="text-sm text-white/50">Please login as an administrator.</p>
        </div>
      </div>
    )
  }

  const notificationStats = [
    {
      title: "Total Sent",
      value: "1,247",
      subtitle: "This month",
      icon: Send,
      color: "text-hotel-gold",
      trend: "+18%"
    },
    {
      title: "Open Rate",
      value: "68%",
      subtitle: "Email engagement",
      icon: Mail,
      color: "text-hotel-gold",
      trend: "+5%"
    },
    {
      title: "Active Templates",
      value: "12",
      subtitle: "Email templates",
      icon: MessageSquare,
      color: "text-hotel-gold",
      trend: "0%"
    },
    {
      title: "Failed Sends",
      value: "3",
      subtitle: "Last 24 hours",
      icon: AlertTriangle,
      color: "text-hotel-gold",
      trend: "-67%"
    }
  ]

  const recentNotifications = [
    {
      id: 1,
      type: "booking_confirmation",
      recipient: "john.doe@email.com",
      subject: "Booking Confirmation - Room 201",
      timestamp: "2024-03-16 10:30:00",
      status: "delivered",
      priority: "high"
    },
    {
      id: 2,
      type: "welcome_email",
      recipient: "sarah.smith@email.com",
      subject: "Welcome to Sri Kumaran Castle Inn",
      timestamp: "2024-03-16 09:15:00",
      status: "delivered",
      priority: "medium"
    },
    {
      id: 3,
      type: "payment_reminder",
      recipient: "mike.wilson@email.com",
      subject: "Payment Reminder - Booking #1234",
      timestamp: "2024-03-16 08:45:00",
      status: "failed",
      priority: "high"
    }
  ]

  const emailSettings = {
    smtpServer: "smtp.hotel.com",
    smtpPort: 587,
    smtpUser: "notifications@hotel.com",
    fromEmail: "Sri Kumaran Castle Inn <noreply@hotel.com>",
    notifications: true,
    autoSend: true
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-green-500'
      case 'pending': return 'bg-yellow-500'
      case 'failed': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-400'
      case 'medium': return 'text-yellow-400'
      case 'low': return 'text-green-400'
      default: return 'text-gray-400'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-hotel-dark via-hotel-brown to-hotel-dark">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-hotel-gold/20 to-transparent"></div>
        <div className="relative z-10 px-6 py-8">
          <div className="flex justify-between items-center">
            <div>
              <p className="font-serif text-lg italic text-hotel-gold mb-2">Communications</p>
              <h1 className="font-sans text-4xl font-bold uppercase tracking-[0.15em] text-white mb-2">
                NOTIFICATIONS
              </h1>
              <p className="text-white/70">Manage guest communications and email settings</p>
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
        {/* Notification Stats */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-12">
          {notificationStats.map((stat, index) => (
            <div key={index} className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-hotel-gold/20 to-transparent rounded-2xl transform translate-x-1 translate-y-1 group-hover:translate-x-2 group-hover:translate-y-2 transition-all"></div>
              <div className="relative bg-hotel-cream/10 backdrop-blur-sm rounded-2xl border border-hotel-gold/20 p-6 hover:border-hotel-gold/40 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-hotel-gold/20 rounded-xl flex items-center justify-center">
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div className="flex items-center text-green-400">
                    <span className="text-sm">{stat.trend}</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
                <p className="text-hotel-gold font-medium mb-1">{stat.title}</p>
                <p className="text-sm text-white/60">{stat.subtitle}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Recent Notifications */}
          <div className="bg-hotel-cream/5 backdrop-blur-sm rounded-3xl border border-hotel-gold/20 p-8">
            <div className="mb-6">
              <p className="font-serif text-lg italic text-hotel-gold mb-2">Recent</p>
              <h2 className="font-sans text-2xl font-bold uppercase tracking-[0.1em] text-white">
                Notifications
              </h2>
              <div className="w-16 h-0.5 bg-hotel-gold mt-4"></div>
            </div>

            <div className="space-y-4">
              {recentNotifications.map((notification) => (
                <div key={notification.id} className="bg-hotel-cream/5 rounded-2xl border border-hotel-gold/10 p-4">
                  <div className="flex items-start gap-4">
                    <div className={`w-3 h-3 rounded-full ${getStatusColor(notification.status)} mt-1`}></div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-white">{notification.subject}</h4>
                        <span className="text-xs text-white/60">{notification.timestamp}</span>
                      </div>
                      <div className="space-y-1 text-sm text-white/70">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          <span>{notification.recipient}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Bell className="w-4 h-4" />
                          <span className="capitalize">{notification.type.replace('_', ' ')}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4" />
                          <span className={getPriorityColor(notification.priority)}>
                            {notification.priority} priority
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Email Settings */}
          <div className="bg-hotel-cream/5 backdrop-blur-sm rounded-3xl border border-hotel-gold/20 p-8">
            <div className="mb-6">
              <p className="font-serif text-lg italic text-hotel-gold mb-2">Email</p>
              <h2 className="font-sans text-2xl font-bold uppercase tracking-[0.1em] text-white">
                Settings
              </h2>
              <div className="w-16 h-0.5 bg-hotel-gold mt-4"></div>
            </div>

            <div className="space-y-4">
              <div className="bg-hotel-cream/5 rounded-2xl border border-hotel-gold/10 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-hotel-gold/20 rounded-lg flex items-center justify-center">
                      <Mail className="w-5 h-5 text-hotel-gold" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">SMTP Server</h4>
                      <p className="text-sm text-white/60">{emailSettings.smtpServer}</p>
                    </div>
                  </div>
                  <span className="text-sm text-hotel-gold">Port {emailSettings.smtpPort}</span>
                </div>
              </div>

              <div className="bg-hotel-cream/5 rounded-2xl border border-hotel-gold/10 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-hotel-gold/20 rounded-lg flex items-center justify-center">
                      <Users className="w-5 h-5 text-hotel-gold" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">From Email</h4>
                      <p className="text-sm text-white/60">{emailSettings.fromEmail}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-hotel-cream/5 rounded-2xl border border-hotel-gold/10 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-hotel-gold/20 rounded-lg flex items-center justify-center">
                      <Bell className="w-5 h-5 text-hotel-gold" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Auto Send Notifications</h4>
                      <p className="text-sm text-white/60">Send emails automatically</p>
                    </div>
                  </div>
                  <button className={`w-12 h-6 rounded-full transition-colors ${
                    emailSettings.autoSend ? 'bg-green-500' : 'bg-gray-500'
                  }`}>
                    <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                      emailSettings.autoSend ? 'translate-x-6' : 'translate-x-0.5'
                    }`}></div>
                  </button>
                </div>
              </div>

              <div className="bg-hotel-cream/5 rounded-2xl border border-hotel-gold/10 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-hotel-gold/20 rounded-lg flex items-center justify-center">
                      <MessageSquare className="w-5 h-5 text-hotel-gold" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Email Notifications</h4>
                      <p className="text-sm text-white/60">Enable email sending</p>
                    </div>
                  </div>
                  <button className={`w-12 h-6 rounded-full transition-colors ${
                    emailSettings.notifications ? 'bg-green-500' : 'bg-gray-500'
                  }`}>
                    <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                      emailSettings.notifications ? 'translate-x-6' : 'translate-x-0.5'
                    }`}></div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Email Templates */}
        <div className="mt-8 bg-hotel-cream/5 backdrop-blur-sm rounded-3xl border border-hotel-gold/20 p-8">
          <div className="mb-6">
            <p className="font-serif text-lg italic text-hotel-gold mb-2">Email</p>
            <h2 className="font-sans text-2xl font-bold uppercase tracking-[0.1em] text-white">
              Templates
            </h2>
            <div className="w-16 h-0.5 bg-hotel-gold mt-4"></div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="bg-hotel-cream/5 rounded-2xl border border-hotel-gold/10 p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-hotel-gold/20 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-hotel-gold" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Booking Confirmation</h4>
                  <p className="text-sm text-white/60">Sent when booking is confirmed</p>
                </div>
              </div>
              <div className="text-sm text-white/70">
                <p>• Room details and pricing</p>
                <p>• Check-in/out dates</p>
                <p>• Payment confirmation</p>
              </div>
            </div>

            <div className="bg-hotel-cream/5 rounded-2xl border border-hotel-gold/10 p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-hotel-gold/20 rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5 text-hotel-gold" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Welcome Email</h4>
                  <p className="text-sm text-white/60">Sent to new guests</p>
                </div>
              </div>
              <div className="text-sm text-white/70">
                <p>• Welcome message</p>
                <p>• Hotel information</p>
                <p>• Contact details</p>
              </div>
            </div>

            <div className="bg-hotel-cream/5 rounded-2xl border border-hotel-gold/10 p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-hotel-gold/20 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-hotel-gold" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Payment Reminder</h4>
                  <p className="text-sm text-white/60">Payment due notifications</p>
                </div>
              </div>
              <div className="text-sm text-white/70">
                <p>• Payment amount</p>
                <p>• Due date</p>
                <p>• Payment link</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
