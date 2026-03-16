"use client"

import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import Link from "next/link"
import { Shield, AlertTriangle, Users, Settings, Home, LogOut, Bell, Clock, Key, Smartphone, Mail, CheckCircle, XCircle, Eye, Lock } from "lucide-react"

export default function AdminSecurityPage() {
  const { user } = useAuth()

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-hotel-dark via-hotel-brown to-hotel-dark px-4">
        <div className="w-full max-w-md p-8 text-center bg-hotel-cream/10 backdrop-blur-sm rounded-2xl border border-hotel-gold/20">
          <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Shield className="w-8 h-8 text-red-400" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-white mb-4">Access Denied</h1>
          <p className="text-white/70 mb-2">Admin access required</p>
          <p className="text-sm text-white/50">Please login as an administrator.</p>
        </div>
      </div>
    )
  }

  const securityStats = [
    {
      title: "Security Score",
      value: "98%",
      subtitle: "Overall rating",
      icon: Shield,
      color: "text-hotel-gold",
      trend: "+2%"
    },
    {
      title: "Active Sessions",
      value: "24",
      subtitle: "Currently logged in",
      icon: Users,
      color: "text-hotel-gold",
      trend: "+12%"
    },
    {
      title: "Threats Blocked",
      value: "3",
      subtitle: "Last 24 hours",
      icon: AlertTriangle,
      color: "text-hotel-gold",
      trend: "0%"
    },
    {
      title: "Failed Attempts",
      value: "1",
      subtitle: "Login failures",
      icon: Lock,
      color: "text-hotel-gold",
      trend: "-50%"
    }
  ]

  const securityEvents = [
    {
      id: 1,
      event: "login_success",
      user: "admin@hotel.com",
      timestamp: "2024-03-16 10:30:00",
      severity: "low",
      ip: "192.168.1.100"
    },
    {
      id: 2,
      event: "failed_login",
      user: "unknown@hotel.com",
      timestamp: "2024-03-16 10:25:00",
      severity: "medium",
      ip: "192.168.1.101"
    },
    {
      id: 3,
      event: "password_change",
      user: "manager@hotel.com",
      timestamp: "2024-03-16 09:45:00",
      severity: "low",
      ip: "192.168.1.102"
    }
  ]

  const securitySettings = {
    twoFactorAuth: true,
    sessionTimeout: true,
    passwordPolicy: true,
    ipWhitelist: false,
    auditLogging: true,
    emailNotifications: true
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'bg-green-500'
      case 'medium': return 'bg-yellow-500'
      case 'high': return 'bg-red-500'
      default: return 'bg-gray-500'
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
              <p className="font-serif text-lg italic text-hotel-gold mb-2">Security</p>
              <h1 className="font-sans text-4xl font-bold uppercase tracking-[0.15em] text-white mb-2">
                CENTER
              </h1>
              <p className="text-white/70">Monitor and protect your hotel's security</p>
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
        {/* Security Stats */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-12">
          {securityStats.map((stat, index) => (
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
          {/* Recent Security Events */}
          <div className="bg-hotel-cream/5 backdrop-blur-sm rounded-3xl border border-hotel-gold/20 p-8">
            <div className="mb-6">
              <p className="font-serif text-lg italic text-hotel-gold mb-2">Recent</p>
              <h2 className="font-sans text-2xl font-bold uppercase tracking-[0.1em] text-white">
                Events
              </h2>
              <div className="w-16 h-0.5 bg-hotel-gold mt-4"></div>
            </div>

            <div className="space-y-4">
              {securityEvents.map((event) => (
                <div key={event.id} className="bg-hotel-cream/5 rounded-2xl border border-hotel-gold/10 p-4">
                  <div className="flex items-start gap-4">
                    <div className={`w-3 h-3 rounded-full ${getSeverityColor(event.severity)} mt-1`}></div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-white">
                          {event.event.replace('_', ' ').toUpperCase()}
                        </h4>
                        <span className="text-xs text-white/60">{event.timestamp}</span>
                      </div>
                      <div className="space-y-1 text-sm text-white/70">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          <span>{event.user}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Shield className="w-4 h-4" />
                          <span>{event.ip}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Security Settings */}
          <div className="bg-hotel-cream/5 backdrop-blur-sm rounded-3xl border border-hotel-gold/20 p-8">
            <div className="mb-6">
              <p className="font-serif text-lg italic text-hotel-gold mb-2">Security</p>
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
                      <Smartphone className="w-5 h-5 text-hotel-gold" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Two-Factor Authentication</h4>
                      <p className="text-sm text-white/60">Extra security layer</p>
                    </div>
                  </div>
                  <button className={`w-12 h-6 rounded-full transition-colors ${
                    securitySettings.twoFactorAuth ? 'bg-green-500' : 'bg-gray-500'
                  }`}>
                    <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                      securitySettings.twoFactorAuth ? 'translate-x-6' : 'translate-x-0.5'
                    }`}></div>
                  </button>
                </div>
              </div>

              <div className="bg-hotel-cream/5 rounded-2xl border border-hotel-gold/10 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-hotel-gold/20 rounded-lg flex items-center justify-center">
                      <Clock className="w-5 h-5 text-hotel-gold" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Session Timeout</h4>
                      <p className="text-sm text-white/60">Auto-logout after inactivity</p>
                    </div>
                  </div>
                  <button className={`w-12 h-6 rounded-full transition-colors ${
                    securitySettings.sessionTimeout ? 'bg-green-500' : 'bg-gray-500'
                  }`}>
                    <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                      securitySettings.sessionTimeout ? 'translate-x-6' : 'translate-x-0.5'
                    }`}></div>
                  </button>
                </div>
              </div>

              <div className="bg-hotel-cream/5 rounded-2xl border border-hotel-gold/10 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-hotel-gold/20 rounded-lg flex items-center justify-center">
                      <Key className="w-5 h-5 text-hotel-gold" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Strong Password Policy</h4>
                      <p className="text-sm text-white/60">Enforce complex passwords</p>
                    </div>
                  </div>
                  <button className={`w-12 h-6 rounded-full transition-colors ${
                    securitySettings.passwordPolicy ? 'bg-green-500' : 'bg-gray-500'
                  }`}>
                    <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                      securitySettings.passwordPolicy ? 'translate-x-6' : 'translate-x-0.5'
                    }`}></div>
                  </button>
                </div>
              </div>

              <div className="bg-hotel-cream/5 rounded-2xl border border-hotel-gold/10 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-hotel-gold/20 rounded-lg flex items-center justify-center">
                      <Mail className="w-5 h-5 text-hotel-gold" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Email Notifications</h4>
                      <p className="text-sm text-white/60">Alert on security events</p>
                    </div>
                  </div>
                  <button className={`w-12 h-6 rounded-full transition-colors ${
                    securitySettings.emailNotifications ? 'bg-green-500' : 'bg-gray-500'
                  }`}>
                    <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                      securitySettings.emailNotifications ? 'translate-x-6' : 'translate-x-0.5'
                    }`}></div>
                  </button>
                </div>
              </div>

              <div className="bg-hotel-cream/5 rounded-2xl border border-hotel-gold/10 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-hotel-gold/20 rounded-lg flex items-center justify-center">
                      <Eye className="w-5 h-5 text-hotel-gold" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">Audit Logging</h4>
                      <p className="text-sm text-white/60">Track all activities</p>
                    </div>
                  </div>
                  <button className={`w-12 h-6 rounded-full transition-colors ${
                    securitySettings.auditLogging ? 'bg-green-500' : 'bg-gray-500'
                  }`}>
                    <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                      securitySettings.auditLogging ? 'translate-x-6' : 'translate-x-0.5'
                    }`}></div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Security Recommendations */}
        <div className="mt-8 bg-hotel-cream/5 backdrop-blur-sm rounded-3xl border border-hotel-gold/20 p-8">
          <div className="mb-6">
            <p className="font-serif text-lg italic text-hotel-gold mb-2">Security</p>
            <h2 className="font-sans text-2xl font-bold uppercase tracking-[0.1em] text-white">
              Recommendations
            </h2>
            <div className="w-16 h-0.5 bg-hotel-gold mt-4"></div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-green-400">Strong Security Posture</h4>
                  <p className="text-sm text-white/70 mt-1">Your security settings are well configured</p>
                </div>
              </div>
            </div>

            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-yellow-400 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-yellow-400">Update Recommended</h4>
                  <p className="text-sm text-white/70 mt-1">Consider enabling IP whitelist for additional protection</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
