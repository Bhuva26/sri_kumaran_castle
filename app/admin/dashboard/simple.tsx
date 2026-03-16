"use client"

import { useAuth } from "@/contexts/auth-context"

export default function AdminDashboard() {
  const { user } = useAuth()

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="w-full max-w-md p-8 text-center">
          <h1 className="text-2xl font-bold text-red-600">Access Denied</h1>
          <p className="text-muted-foreground">You don't have permission to access this page.</p>
          <p className="text-sm text-muted-foreground">Please login as an administrator.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, {user?.name}</p>
      </div>

      {/* Simple Stats */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <div className="p-6 border rounded-lg bg-card">
          <h3 className="text-lg font-semibold mb-2">Total Rooms</h3>
          <p className="text-2xl font-bold text-hotel-gold">4</p>
          <p className="text-sm text-muted-foreground">Available rooms</p>
        </div>

        <div className="p-6 border rounded-lg bg-card">
          <h3 className="text-lg font-semibold mb-2">Total Bookings</h3>
          <p className="text-2xl font-bold text-hotel-gold">0</p>
          <p className="text-sm text-muted-foreground">All bookings</p>
        </div>

        <div className="p-6 border rounded-lg bg-card">
          <h3 className="text-lg font-semibold mb-2">Total Users</h3>
          <p className="text-2xl font-bold text-hotel-gold">0</p>
          <p className="text-sm text-muted-foreground">Registered users</p>
        </div>

        <div className="p-6 border rounded-lg bg-card">
          <h3 className="text-lg font-semibold mb-2">Revenue</h3>
          <p className="text-2xl font-bold text-hotel-gold">₹0</p>
          <p className="text-sm text-muted-foreground">Total revenue</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <div className="p-6 border rounded-lg bg-card">
          <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <button className="p-4 border rounded-lg bg-primary text-white hover:bg-primary/90">
              Manage Rooms
            </button>
            <button className="p-4 border rounded-lg bg-primary text-white hover:bg-primary/90">
              Manage Bookings
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
