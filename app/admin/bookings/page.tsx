"use client"

import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"

export default function AdminBookingsPage() {
  const { user } = useAuth()
  const [bookings, setBookings] = useState([
    {
      id: "1",
      guestName: "John Doe",
      roomType: "Deluxe Room",
      checkIn: "2026-02-20",
      checkOut: "2026-02-22",
      status: "confirmed",
      totalAmount: 5000
    },
    {
      id: "2",
      guestName: "Jane Smith", 
      roomType: "Family Suite",
      checkIn: "2026-02-25",
      checkOut: "2026-02-28",
      status: "pending",
      totalAmount: 8000
    },
    {
      id: "3",
      guestName: "Bob Johnson",
      roomType: "Standard Room",
      checkIn: "2026-02-18",
      checkOut: "2026-02-20",
      status: "checked-out",
      totalAmount: 3000
    }
  ])

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="w-full max-w-md p-8 text-center">
          <h1 className="text-2xl font-bold text-red-600">Access Denied</h1>
          <p className="text-muted-foreground">Admin access required</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Manage Bookings</h1>
        <p className="text-muted-foreground">View and manage all hotel bookings</p>
      </div>

      <div className="mb-6 flex gap-4">
        <select className="border rounded-md px-4 py-2 bg-background">
          <option value="all">All Status</option>
          <option value="confirmed">Confirmed</option>
          <option value="pending">Pending</option>
          <option value="checked-out">Checked Out</option>
        </select>
        <button className="bg-hotel-gold text-white px-6 py-2 rounded-md hover:bg-hotel-gold/90">
          Export Bookings
        </button>
      </div>

      <div className="grid gap-6">
        {bookings.map((booking) => (
          <div key={booking.id} className="border rounded-lg p-6 bg-card">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-semibold">{booking.guestName}</h3>
                <p className="text-muted-foreground">{booking.roomType}</p>
                <p className="text-sm text-muted-foreground">
                  {booking.checkIn} → {booking.checkOut}
                </p>
                <p className="text-2xl font-bold text-hotel-gold">₹{booking.totalAmount}</p>
              </div>
              <div className="flex gap-2">
                <span className={`px-2 py-1 rounded text-xs ${
                  booking.status === 'confirmed' ? 'bg-green-100 text-green-800' : 
                  booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 
                  'bg-gray-100 text-gray-800'
                }`}>
                  {booking.status}
                </span>
                <button 
                  onClick={() => {
                    const updatedBookings = bookings.map(b => 
                      b.id === booking.id ? { ...b, status: 'confirmed' } : b
                    )
                    setBookings(updatedBookings)
                  }}
                  className="bg-blue-600 text-white px-3 py-1 rounded text-sm"
                >
                  Confirm
                </button>
                <button 
                  onClick={() => {
                    if (confirm(`Cancel booking for ${booking.guestName}?`)) {
                      setBookings(bookings.filter(b => b.id !== booking.id))
                    }
                  }}
                  className="bg-red-600 text-white px-3 py-1 rounded text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
