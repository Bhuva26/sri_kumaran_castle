"use client"

import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"

export default function StaffRoomStatusPage() {
  const { user } = useAuth()
  const [rooms, setRooms] = useState([
    {
      id: "1",
      roomNumber: "101",
      roomType: "Standard Room",
      floor: "1st Floor",
      status: "available",
      lastCleaned: "2026-02-19 08:30",
      nextGuest: "John Doe",
      checkInTime: "14:00",
      cleaningStatus: "clean",
      maintenanceStatus: "none",
      notes: "Room ready for guest"
    },
    {
      id: "2",
      roomNumber: "102",
      roomType: "Standard Room",
      floor: "1st Floor",
      status: "occupied",
      lastCleaned: "2026-02-18 16:00",
      currentGuest: "Jane Smith",
      checkInTime: "15:00",
      checkOutTime: "2026-02-20 11:00",
      cleaningStatus: "needs-cleaning",
      maintenanceStatus: "none",
      notes: "Guest staying 2 nights"
    },
    {
      id: "3",
      roomNumber: "201",
      roomType: "Deluxe Room",
      floor: "2nd Floor",
      status: "maintenance",
      lastCleaned: "2026-02-17 10:00",
      cleaningStatus: "clean",
      maintenanceStatus: "ac-repair",
      maintenanceNotes: "AC unit not working, technician called",
      estimatedReady: "2026-02-19 18:00",
      notes: "Under maintenance"
    },
    {
      id: "4",
      roomNumber: "301",
      roomType: "Family Suite",
      floor: "3rd Floor",
      status: "available",
      lastCleaned: "2026-02-19 09:15",
      cleaningStatus: "clean",
      maintenanceStatus: "none",
      notes: "Deep cleaned and ready"
    }
  ])

  const [filter, setFilter] = useState("all")
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null)

  if (!user || (user.role !== 'staff' && user.role !== 'admin')) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="w-full max-w-md p-8 text-center">
          <h1 className="text-2xl font-bold text-red-600">Access Denied</h1>
          <p className="text-muted-foreground">Staff access required</p>
        </div>
      </div>
    )
  }

  const filteredRooms = rooms.filter(room => {
    if (filter === "all") return true
    if (filter === "available") return room.status === "available"
    if (filter === "occupied") return room.status === "occupied"
    if (filter === "maintenance") return room.status === "maintenance"
    return true
  })

  const updateRoomStatus = (roomId: string, field: string, value: string) => {
    const updatedRooms = rooms.map(room => 
      room.id === roomId ? { ...room, [field]: value } : room
    )
    setRooms(updatedRooms)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-800'
      case 'occupied': return 'bg-blue-100 text-blue-800'
      case 'maintenance': return 'bg-red-100 text-red-800'
      case 'clean': return 'bg-green-100 text-green-800'
      case 'needs-cleaning': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Room Status Management</h1>
        <p className="text-muted-foreground">Update room cleaning and maintenance status</p>
      </div>

      {/* Filters */}
      <div className="mb-6 flex gap-4">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border rounded-md px-4 py-2 bg-background"
        >
          <option value="all">All Rooms</option>
          <option value="available">Available</option>
          <option value="occupied">Occupied</option>
          <option value="maintenance">Maintenance</option>
        </select>
        <button className="bg-hotel-gold text-white px-6 py-2 rounded-md hover:bg-hotel-gold/90">
          Refresh Status
        </button>
      </div>

      {/* Room Statistics */}
      <div className="grid gap-4 md:grid-cols-4 mb-6">
        <div className="p-4 border rounded-lg bg-card">
          <h3 className="text-sm font-medium text-muted-foreground">Total Rooms</h3>
          <p className="text-2xl font-bold text-foreground">{rooms.length}</p>
        </div>
        <div className="p-4 border rounded-lg bg-card">
          <h3 className="text-sm font-medium text-muted-foreground">Available</h3>
          <p className="text-2xl font-bold text-green-600">
            {rooms.filter(r => r.status === 'available').length}
          </p>
        </div>
        <div className="p-4 border rounded-lg bg-card">
          <h3 className="text-sm font-medium text-muted-foreground">Occupied</h3>
          <p className="text-2xl font-bold text-blue-600">
            {rooms.filter(r => r.status === 'occupied').length}
          </p>
        </div>
        <div className="p-4 border rounded-lg bg-card">
          <h3 className="text-sm font-medium text-muted-foreground">Maintenance</h3>
          <p className="text-2xl font-bold text-red-600">
            {rooms.filter(r => r.status === 'maintenance').length}
          </p>
        </div>
      </div>

      {/* Rooms Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredRooms.map((room) => (
          <div key={room.id} className="border rounded-lg p-6 bg-card">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold">Room {room.roomNumber}</h3>
                <p className="text-sm text-muted-foreground">{room.roomType}</p>
                <p className="text-sm text-muted-foreground">{room.floor}</p>
              </div>
              <span className={`px-2 py-1 rounded text-xs ${getStatusColor(room.status)}`}>
                {room.status}
              </span>
            </div>

            {/* Room Details */}
            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-sm">
                <span className="font-medium">Cleaning Status:</span>
                <span className={`px-2 py-1 rounded text-xs ${getStatusColor(room.cleaningStatus)}`}>
                  {room.cleaningStatus.replace('-', ' ')}
                </span>
              </div>
              
              <div className="flex justify-between text-sm">
                <span className="font-medium">Last Cleaned:</span>
                <span className="text-muted-foreground">{room.lastCleaned}</span>
              </div>

              {room.currentGuest && (
                <div className="text-sm">
                  <span className="font-medium">Current Guest:</span>
                  <span className="text-muted-foreground ml-1">{room.currentGuest}</span>
                </div>
              )}

              {room.nextGuest && (
                <div className="text-sm">
                  <span className="font-medium">Next Guest:</span>
                  <span className="text-muted-foreground ml-1">{room.nextGuest}</span>
                </div>
              )}

              {room.maintenanceStatus !== 'none' && (
                <div className="text-sm">
                  <span className="font-medium">Maintenance:</span>
                  <span className="text-red-600 ml-1">{room.maintenanceStatus}</span>
                  {room.estimatedReady && (
                    <span className="text-muted-foreground ml-1">(Ready: {room.estimatedReady})</span>
                  )}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="space-y-2">
              {room.status === 'available' && (
                <button
                  onClick={() => updateRoomStatus(room.id, 'cleaningStatus', 'needs-cleaning')}
                  className="w-full bg-yellow-600 text-white px-4 py-2 rounded-md hover:bg-yellow-700"
                >
                  Mark Needs Cleaning
                </button>
              )}

              {room.cleaningStatus === 'needs-cleaning' && (
                <button
                  onClick={() => updateRoomStatus(room.id, 'cleaningStatus', 'clean')}
                  className="w-full bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
                >
                  Mark Cleaned
                </button>
              )}

              <button
                onClick={() => setSelectedRoom(room.id === selectedRoom ? null : room.id)}
                className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
              >
                {selectedRoom === room.id ? 'Hide Details' : 'Update Details'}
              </button>
            </div>

            {/* Expanded Details */}
            {selectedRoom === room.id && (
              <div className="mt-4 pt-4 border-t">
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium mb-1">Notes</label>
                    <textarea
                      value={room.notes}
                      onChange={(e) => updateRoomStatus(room.id, 'notes', e.target.value)}
                      className="w-full border rounded-md px-3 py-2 bg-background"
                      rows={3}
                      placeholder="Add notes about this room..."
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-1">Maintenance Status</label>
                    <select
                      value={room.maintenanceStatus}
                      onChange={(e) => updateRoomStatus(room.id, 'maintenanceStatus', e.target.value)}
                      className="w-full border rounded-md px-3 py-2 bg-background"
                    >
                      <option value="none">No Issues</option>
                      <option value="ac-repair">AC Repair</option>
                      <option value="plumbing">Plumbing</option>
                      <option value="electrical">Electrical</option>
                      <option value="furniture">Furniture</option>
                    </select>
                  </div>

                  <button
                    onClick={() => {
                      updateRoomStatus(room.id, 'lastCleaned', new Date().toLocaleString())
                      alert(`Room ${room.roomNumber} status updated successfully!`)
                    }}
                    className="w-full bg-hotel-gold text-white px-4 py-2 rounded-md hover:bg-hotel-gold/90"
                  >
                    Save Updates
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
