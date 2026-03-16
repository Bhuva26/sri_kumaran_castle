"use client"

import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"

export default function RoomsPage() {
  const { user } = useAuth()
  const [filters, setFilters] = useState({
    priceRange: [0, 10000],
    capacity: 1,
    amenities: [] as string[],
    roomType: "all"
  })
  const [sortBy, setSortBy] = useState("price-low")

  const [rooms] = useState([
    {
      id: "1",
      name: "Standard Room",
      type: "standard",
      price: 1500,
      capacity: 2,
      amenities: ["AC", "Wi-Fi", "TV"],
      images: ["https://images.unsplash.com/photo-1631049307264-da0ec937c5ea?w=400&h=300&fit=crop&auto=format"],
      rating: 4.2,
      reviews: 128,
      available: true,
      description: "Comfortable room with essential amenities",
      features: ["City View", "Work Desk", "Mini Fridge"]
    },
    {
      id: "2",
      name: "Deluxe Room",
      type: "deluxe",
      price: 2500,
      capacity: 2,
      amenities: ["AC", "Wi-Fi", "TV", "Mini Bar"],
      images: ["https://images.unsplash.com/photo-1611892446495-6e5fec2b7d7a?w=400&h=300&fit=crop"],
      rating: 4.5,
      reviews: 89,
      available: true,
      description: "Elegant room with premium furnishings",
      features: ["Balcony", "City View", "Premium Amenities"]
    },
    {
      id: "3",
      name: "Family Suite",
      type: "suite",
      price: 5000,
      capacity: 4,
      amenities: ["AC", "Wi-Fi", "TV", "Kitchen", "Living Room"],
      images: ["https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=300&fit=crop"],
      rating: 4.7,
      reviews: 56,
      available: true,
      description: "Spacious suite perfect for families",
      features: ["Kitchen", "Living Area", "Multiple Bedrooms"]
    },
    {
      id: "4",
      name: "Premier Room",
      type: "premier",
      price: 3500,
      capacity: 4,
      amenities: ["AC", "Wi-Fi", "TV", "Jacuzzi"],
      images: ["https://images.unsplash.com/photo-1564013799919-ab600027ffcac?w=400&h=300&fit=crop&auto=format"],
      rating: 4.8,
      reviews: 34,
      available: false,
      description: "Luxury room with premium features",
      features: ["Jacuzzi", "Premium View", "Butler Service"]
    }
  ])

  const [recommendations] = useState([
    {
      id: "1",
      title: "Best Value for Money",
      rooms: ["Standard Room", "Deluxe Room"],
      reason: "Great amenities at affordable prices"
    },
    {
      id: "2", 
      title: "Perfect for Families",
      rooms: ["Family Suite"],
      reason: "Spacious with kitchen and living area"
    },
    {
      id: "3",
      title: "Romantic Getaway",
      rooms: ["Deluxe Room", "Premier Room"],
      reason: "Premium amenities and beautiful views"
    },
    {
      id: "4",
      title: "Business Travel",
      rooms: ["Standard Room", "Deluxe Room"],
      reason: "Work desk and high-speed Wi-Fi"
    }
  ])

  const filteredRooms = rooms.filter(room => {
    const matchesPrice = room.price >= filters.priceRange[0] && room.price <= filters.priceRange[1]
    const matchesCapacity = room.capacity >= filters.capacity
    const matchesType = filters.roomType === "all" || room.type === filters.roomType
    const matchesAmenities = filters.amenities.length === 0 || 
      filters.amenities.every(amenity => room.amenities.includes(amenity))
    
    return matchesPrice && matchesCapacity && matchesType && matchesAmenities
  })

  const sortedRooms = [...filteredRooms].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "rating":
        return b.rating - a.rating
      case "reviews":
        return b.reviews - a.reviews
      default:
        return 0
    }
  })

  const toggleAmenity = (amenity: string) => {
    setFilters(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }))
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Our Rooms</h1>
        <p className="text-muted-foreground">Find the perfect room for your stay</p>
      </div>

      {/* Smart Recommendations */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Smart Recommendations</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {recommendations.map((rec) => (
            <div key={rec.id} className="p-4 border rounded-lg bg-card">
              <h3 className="font-semibold mb-2">{rec.title}</h3>
              <p className="text-sm text-muted-foreground mb-2">{rec.reason}</p>
              <div className="flex flex-wrap gap-1">
                {rec.rooms.map((roomName, index) => (
                  <span key={index} className="px-2 py-1 bg-hotel-gold/20 text-hotel-gold rounded text-xs">
                    {roomName}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6 p-6 border rounded-lg bg-card">
        <h2 className="text-lg font-semibold mb-4">Filters</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="block text-sm font-medium mb-2">Room Type</label>
            <select
              value={filters.roomType}
              onChange={(e) => setFilters({...filters, roomType: e.target.value})}
              className="w-full border rounded-md px-3 py-2 bg-background"
            >
              <option value="all">All Types</option>
              <option value="standard">Standard</option>
              <option value="deluxe">Deluxe</option>
              <option value="suite">Suite</option>
              <option value="premier">Premier</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Max Price: ₹{filters.priceRange[1]}</label>
            <input
              type="range"
              min="0"
              max="10000"
              step="500"
              value={filters.priceRange[1]}
              onChange={(e) => setFilters({...filters, priceRange: [filters.priceRange[0], parseInt(e.target.value)]})}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Min Guests</label>
            <select
              value={filters.capacity}
              onChange={(e) => setFilters({...filters, capacity: parseInt(e.target.value)})}
              className="w-full border rounded-md px-3 py-2 bg-background"
            >
              <option value={1}>1 Guest</option>
              <option value={2}>2 Guests</option>
              <option value={3}>3 Guests</option>
              <option value={4}>4 Guests</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full border rounded-md px-3 py-2 bg-background"
            >
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Rating</option>
              <option value="reviews">Reviews</option>
            </select>
          </div>
        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium mb-2">Amenities</label>
          <div className="flex flex-wrap gap-2">
            {["AC", "Wi-Fi", "TV", "Mini Bar", "Kitchen", "Jacuzzi"].map((amenity) => (
              <button
                key={amenity}
                onClick={() => toggleAmenity(amenity)}
                className={`px-3 py-1 rounded-full text-sm ${
                  filters.amenities.includes(amenity)
                    ? "bg-hotel-gold text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                {amenity}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-4 flex justify-between items-center">
        <p className="text-muted-foreground">
          Showing {sortedRooms.length} of {rooms.length} rooms
        </p>
        <button className="text-hotel-gold hover:underline">
          Clear Filters
        </button>
      </div>

      {/* Rooms Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {sortedRooms.map((room) => (
          <div key={room.id} className="border rounded-lg overflow-hidden bg-card">
            <div className="aspect-video bg-gray-200">
              <img 
                src={room.images[0]} 
                alt={room.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-semibold">{room.name}</h3>
                <span className={`px-2 py-1 rounded text-xs ${
                  room.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {room.available ? 'Available' : 'Occupied'}
                </span>
              </div>
              
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center">
                  <span className="text-yellow-500">★</span>
                  <span className="text-sm ml-1">{room.rating}</span>
                </div>
                <span className="text-sm text-muted-foreground">({room.reviews} reviews)</span>
              </div>

              <p className="text-muted-foreground text-sm mb-3">{room.description}</p>

              <div className="flex flex-wrap gap-1 mb-3">
                {room.amenities.map((amenity, index) => (
                  <span key={index} className="px-2 py-1 bg-gray-100 rounded text-xs">
                    {amenity}
                  </span>
                ))}
              </div>

              <div className="flex justify-between items-center mb-3">
                <div>
                  <span className="text-2xl font-bold text-hotel-gold">₹{room.price}</span>
                  <span className="text-sm text-muted-foreground">/night</span>
                </div>
                <span className="text-sm text-muted-foreground">{room.capacity} guests</span>
              </div>

              <div className="space-y-2">
                <div className="text-sm text-muted-foreground">
                  {room.features.map((feature, index) => (
                    <span key={index}>• {feature}{index < room.features.length - 1 ? ', ' : ''}</span>
                  ))}
                </div>
                <button
                  onClick={() => window.location.href = `/booking?room=${room.id}`}
                  disabled={!room.available}
                  className="w-full bg-hotel-gold text-white px-4 py-2 rounded-md hover:bg-hotel-gold/90 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {room.available ? 'Book Now' : 'Not Available'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {sortedRooms.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No rooms found matching your criteria</p>
          <button className="mt-4 text-hotel-gold hover:underline">
            Clear Filters
          </button>
        </div>
      )}
    </div>
  )
}
