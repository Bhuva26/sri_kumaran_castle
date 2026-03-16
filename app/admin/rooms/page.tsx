"use client"

import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"

export default function AdminRoomsPage() {
  const { user } = useAuth()
  const [rooms, setRooms] = useState([
    {
      id: "1",
      name: "Standard Room",
      type: "standard",
      price: 1500,
      capacity: 2,
      status: "available",
      amenities: ["AC", "Wi-Fi", "TV"]
    },
    {
      id: "2", 
      name: "Deluxe Room",
      type: "deluxe",
      price: 2500,
      capacity: 2,
      status: "available",
      amenities: ["AC", "Wi-Fi", "TV", "Mini Bar"]
    },
    {
      id: "3",
      name: "Family Suite",
      type: "suite",
      price: 5000,
      capacity: 4,
      status: "occupied",
      amenities: ["AC", "Wi-Fi", "TV", "Kitchen", "Living Room"]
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
        <h1 className="text-3xl font-bold text-foreground">Manage Rooms</h1>
        <p className="text-muted-foreground">Add, edit, and manage hotel rooms</p>
      </div>

      <div className="mb-6">
        <button 
          onClick={() => {
            const newRoom = {
              id: Date.now().toString(),
              name: "New Room",
              type: "standard",
              price: 2000,
              capacity: 2,
              status: "available",
              amenities: ["AC", "Wi-Fi"]
            }
            setRooms([...rooms, newRoom])
          }}
          className="bg-hotel-gold text-white px-6 py-3 rounded-md hover:bg-hotel-gold/90"
        >
          + Add New Room
        </button>
      </div>

      <div className="grid gap-6">
        {rooms.map((room) => (
          <div key={room.id} className="border rounded-lg p-6 bg-card">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-semibold">{room.name}</h3>
                <p className="text-muted-foreground">{room.type} • {room.capacity} guests</p>
                <p className="text-2xl font-bold text-hotel-gold">₹{room.price}</p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => {
                    const updatedRooms = rooms.map(r => 
                      r.id === room.id ? { ...r, name: r.name + " (Updated)" } : r
                    )
                    setRooms(updatedRooms)
                  }}
                  className="bg-blue-600 text-white px-3 py-1 rounded text-sm"
                >
                  Edit
                </button>
                <button 
                  onClick={() => {
                    if (confirm(`Delete ${room.name}?`)) {
                      setRooms(rooms.filter(r => r.id !== room.id))
                    }
                  }}
                  className="bg-red-600 text-white px-3 py-1 rounded text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
            <div className="flex gap-4">
              <span className={`px-2 py-1 rounded text-xs ${
                room.status === 'available' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>
                {room.status}
              </span>
              <div className="text-sm text-muted-foreground">
                <p>• {room.amenities.join(" • ")}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
