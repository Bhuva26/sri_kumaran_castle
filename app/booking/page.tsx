"use client"

import { useState } from "react"

export default function BookingPage() {
  const [selectedRoom, setSelectedRoom] = useState("")
  const [bookingData, setBookingData] = useState({
    checkIn: "",
    checkOut: "",
    guests: 1,
    roomType: "",
    specialRequests: "",
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    totalPrice: 0
  })

  const [rooms] = useState([
    {
      id: "1",
      name: "Standard Room",
      type: "standard",
      price: { base: 1500 },
      capacity: 2,
      amenities: ["AC", "Wi-Fi", "TV"],
      images: ["https://images.unsplash.com/photo-1631049307264-da0ec937c5ea?w=400&h=300&fit=crop&auto=format"],
      available: true
    },
    {
      id: "2",
      name: "Deluxe Room",
      type: "deluxe",
      price: { base: 2500 },
      capacity: 2,
      amenities: ["AC", "Wi-Fi", "TV", "Mini Bar"],
      images: ["https://images.unsplash.com/photo-1611892446495-6e5fec2b7d7a?w=400&h=300&fit=crop&auto=format"],
      available: true
    },
    {
      id: "3",
      name: "Family Suite",
      type: "suite",
      price: { base: 5000 },
      capacity: 4,
      amenities: ["AC", "Wi-Fi", "TV", "Mini Bar", "Kitchen"],
      images: ["https://images.unsplash.com/photo-1564013799919-ab600027ffcac?w=400&h=300&fit=crop&auto=format"],
      available: true
    },
    {
      id: "4",
      name: "Premier Room",
      type: "premier",
      price: { base: 3500 },
      capacity: 4,
      amenities: ["AC", "Wi-Fi", "TV", "Jacuzzi"],
      images: ["https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=300&fit=crop&auto=format"],
      available: false
    }
  ])

  const calculateTotalPrice = () => {
    if (!selectedRoom || !bookingData.checkIn || !bookingData.checkOut) {
      setBookingData({...bookingData, totalPrice: 0})
      return
    }

    const room = rooms.find(r => r.id === selectedRoom)
    if (!room) return

    const checkIn = new Date(bookingData.checkIn)
    const checkOut = new Date(bookingData.checkOut)
    const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24))
    const totalPrice = room.price.base * nights * bookingData.guests
    setBookingData({...bookingData, totalPrice})
  }

  const handleRoomSelect = (roomId: string) => {
    console.log('Room selected:', roomId)
    const room = rooms.find(r => r.id === roomId)
    if (room) {
      console.log('Room found:', room)
      setSelectedRoom(roomId)
      setBookingData({...bookingData, roomType: room.name})
      calculateTotalPrice()
    } else {
      console.log('Room not found for ID:', roomId)
    }
  }

  const submitBooking = async () => {
    console.log('Submit booking clicked')
    console.log('Selected room:', selectedRoom)
    console.log('Booking data:', bookingData)
    
    if (!selectedRoom || !bookingData.checkIn || !bookingData.checkOut) {
      console.log('Missing basic booking info')
      alert("Please fill all required fields")
      return
    }

    if (!bookingData.customerName || !bookingData.customerEmail || !bookingData.customerPhone) {
      console.log('Missing customer info')
      alert("Please fill in your contact information")
      return
    }

    try {
      // Here you would normally send to backend API
      const bookingPayload = {
        roomId: selectedRoom,
        roomType: bookingData.roomType,
        checkIn: bookingData.checkIn,
        checkOut: bookingData.checkOut,
        guests: bookingData.guests,
        totalPrice: bookingData.totalPrice,
        specialRequests: bookingData.specialRequests,
        customerName: bookingData.customerName,
        customerEmail: bookingData.customerEmail,
        customerPhone: bookingData.customerPhone
      }

      console.log('Booking payload:', bookingPayload)
      alert(`Booking confirmed! Total: ₹${bookingData.totalPrice}\n\nBooking details have been logged to console.`)
      
      // Reset form after successful booking
      setSelectedRoom("")
      setBookingData({
        checkIn: "",
        checkOut: "",
        guests: 1,
        customerName: "",
        customerEmail: "",
        customerPhone: "",
        roomType: "",
        specialRequests: "",
        totalPrice: 0
      })
    } catch (error) {
      console.error('Booking error:', error)
      alert("Failed to submit booking. Please try again.")
    }
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Book Your Stay</h1>
        <p className="text-muted-foreground">Select room and dates for your perfect stay</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Room Selection */}
        <div className="lg:col-span-2">
          <div className="p-6 border rounded-lg bg-card">
            <h2 className="text-xl font-semibold mb-4">Select Room</h2>
            
            <div className="grid gap-4 md:grid-cols-2">
              {rooms.map((room) => (
                <div 
                  key={room.id}
                  onClick={() => handleRoomSelect(room.id)}
                  className={`border rounded-lg p-4 cursor-pointer transition-all ${
                    selectedRoom === room.id 
                      ? 'border-hotel-gold bg-hotel-gold/10' 
                      : 'border-border hover:border-hotel-gold/50'
                  } ${!room.available ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <div className="aspect-video mb-3 bg-gray-200 rounded overflow-hidden">
                    <img 
                      src={room.images[0]} 
                      alt={room.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="font-semibold mb-2">{room.name}</h3>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-2xl font-bold text-hotel-gold">₹{room.price.base}</span>
                    <span className="text-sm text-muted-foreground">per night</span>
                  </div>
                  <div className="space-y-1 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">Capacity:</span>
                      <span>{room.capacity} guests</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {room.amenities.map((amenity, index) => (
                        <span key={index} className="px-2 py-1 bg-gray-100 rounded text-xs">
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>
                  {!room.available && (
                    <div className="mt-2 p-2 bg-red-100 text-red-800 rounded text-sm text-center">
                      Not Available
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Booking Details */}
        <div>
          <div className="p-6 border rounded-lg bg-card">
            <h2 className="text-xl font-semibold mb-4">Booking Details</h2>
            
            {selectedRoom && (
              <div className="mb-4 p-3 bg-hotel-gold/10 rounded">
                <p className="text-sm text-muted-foreground">Selected Room:</p>
                <p className="font-semibold">{bookingData.roomType}</p>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Check-in Date</label>
                <input
                  type="date"
                  value={bookingData.checkIn}
                  onChange={(e) => {
                    setBookingData({...bookingData, checkIn: e.target.value})
                    calculateTotalPrice()
                  }}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full border rounded-md px-3 py-2 bg-background"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Check-out Date</label>
                <input
                  type="date"
                  value={bookingData.checkOut}
                  onChange={(e) => {
                    setBookingData({...bookingData, checkOut: e.target.value})
                    calculateTotalPrice()
                  }}
                  min={bookingData.checkIn || new Date().toISOString().split('T')[0]}
                  className="w-full border rounded-md px-3 py-2 bg-background"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Number of Guests</label>
                <select
                  value={bookingData.guests}
                  onChange={(e) => {
                    setBookingData({...bookingData, guests: parseInt(e.target.value)})
                    calculateTotalPrice()
                  }}
                  className="w-full border rounded-md px-3 py-2 bg-background"
                >
                  <option value={1}>1 Guest</option>
                  <option value={2}>2 Guests</option>
                  <option value={3}>3 Guests</option>
                  <option value={4}>4 Guests</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Special Requests</label>
                <textarea
                  value={bookingData.specialRequests}
                  onChange={(e) => setBookingData({...bookingData, specialRequests: e.target.value})}
                  className="w-full border rounded-md px-3 py-2 bg-background"
                  rows={3}
                  placeholder="Any special requirements or preferences..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Full Name</label>
                <input
                  type="text"
                  value={bookingData.customerName}
                  onChange={(e) => setBookingData({...bookingData, customerName: e.target.value})}
                  className="w-full border rounded-md px-3 py-2 bg-background"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email Address</label>
                <input
                  type="email"
                  value={bookingData.customerEmail}
                  onChange={(e) => setBookingData({...bookingData, customerEmail: e.target.value})}
                  className="w-full border rounded-md px-3 py-2 bg-background"
                  placeholder="Enter your email address"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Phone Number</label>
                <input
                  type="tel"
                  value={bookingData.customerPhone}
                  onChange={(e) => setBookingData({...bookingData, customerPhone: e.target.value})}
                  className="w-full border rounded-md px-3 py-2 bg-background"
                  placeholder="Enter your phone number"
                  required
                />
              </div>
            </div>

            {/* Price Summary */}
            <div className="mt-6 p-4 border rounded-lg bg-gray-50">
              <h3 className="font-semibold mb-2">Price Summary</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Room Rate:</span>
                  <span>₹{rooms.find(r => r.id === selectedRoom)?.price.base || 0}/night</span>
                </div>
                <div className="flex justify-between">
                  <span>Nights:</span>
                  <span>
                    {bookingData.checkIn && bookingData.checkOut ? 
                      Math.ceil((new Date(bookingData.checkOut).getTime() - new Date(bookingData.checkIn).getTime()) / (1000 * 60 * 60 * 24)) : 
                      0
                    }
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Guests:</span>
                  <span>{bookingData.guests}</span>
                </div>
                <div className="border-t pt-2 flex justify-between font-semibold">
                  <span>Total:</span>
                  <span className="text-xl text-hotel-gold">₹{bookingData.totalPrice}</span>
                </div>
              </div>
            </div>

            <button
              onClick={submitBooking}
              disabled={!selectedRoom || !bookingData.checkIn || !bookingData.checkOut || !bookingData.customerName || !bookingData.customerEmail || !bookingData.customerPhone}
              className="w-full bg-hotel-gold text-white px-6 py-3 rounded-md hover:bg-hotel-gold/90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              SEND BOOKING REQUEST
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
