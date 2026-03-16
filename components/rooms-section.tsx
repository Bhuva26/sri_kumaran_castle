"use client"

import Image from "next/image"
import Link from "next/link"
import { Users, Maximize2, ChevronRight, Wifi, Wind, Tv } from "lucide-react"

const rooms = [
  {
    name: "Standard Room",
    images: ["https://images.unsplash.com/photo-1631049307264-da0ec937c5ea?w=800&h=600&fit=crop&auto=format", "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop&auto=format"],
    capacity: { adults: 2 },
    type: "Standard Room",
    size: "250 sq ft",
    price: { base: 1500 },
    badge: null,
    description:
      "Comfortable and well-appointed rooms with all essential amenities for a pleasant stay. Ideal for solo travelers and couples.",
    amenities: ["AC", "Wi-Fi", "TV"],
  },
  {
    name: "Deluxe Room",
    images: ["https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop&auto=format", "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=600&fit=crop&auto=format"],
    capacity: { adults: 2 },
    type: "Deluxe Room",
    size: "350 sq ft",
    price: { base: 2500 },
    badge: "Only 3 Rooms Left",
    description:
      "Elegantly designed rooms with premium furnishings and stunning views. Perfect for those seeking extra comfort and luxury.",
    amenities: ["AC", "Wi-Fi", "TV"],
  },
  {
    name: "Premier Room",
    images: ["https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=600&fit=crop&auto=format", "https://images.unsplash.com/photo-1631049307264-da0ec937c5ea?w=800&h=600&fit=crop&auto=format"],
    capacity: { adults: 4 },
    type: "Premier Room",
    size: "450 sq ft",
    price: { base: 3500 },
    badge: "Only 2 Rooms Left",
    description:
      "Spacious premier rooms with a separate sitting area and top-of-the-line amenities. The ultimate comfort experience.",
    amenities: ["AC", "Wi-Fi", "TV"],
  },
  {
    name: "Family Suite",
    images: ["https://images.unsplash.com/photo-1564013799919-ab600027ffcac?w=800&h=600&fit=crop&auto=format", "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop&auto=format"],
    capacity: { adults: 4 },
    type: "Family Suite",
    size: "600 sq ft",
    price: { base: 5000 },
    badge: "Only 2 Rooms Left",
    description:
      "Generous family suites with separate living and sleeping areas. Designed for families who want space and luxury.",
    amenities: ["AC", "Wi-Fi", "TV"],
  },
]

export function RoomsSection() {
  // Use local rooms data instead of API
  const isLoading = false
  const error = null

  if (isLoading) {
    return (
      <section id="rooms" className="relative py-20 lg:py-28">
        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <p className="font-serif text-lg italic text-hotel-gold">Select</p>
            <h2 className="mt-2 font-sans text-4xl font-bold uppercase tracking-[0.15em] text-white lg:text-5xl">
              Rooms
            </h2>
            <div className="mx-auto mt-4 h-0.5 w-16 bg-hotel-gold" />
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-hotel-dark/60 h-64 rounded-lg"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section id="rooms" className="relative py-20 lg:py-28">
        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <p className="font-serif text-lg italic text-hotel-gold">Select</p>
            <h2 className="mt-2 font-sans text-4xl font-bold uppercase tracking-[0.15em] text-white lg:text-5xl">
              Rooms
            </h2>
            <div className="mx-auto mt-4 h-0.5 w-16 bg-hotel-gold" />
          </div>
          <div className="text-center text-white">
            <p className="text-xl mb-4">Unable to load rooms</p>
            <p className="text-muted-foreground">{error}</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="rooms" className="relative py-20 lg:py-28">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1611892446495-6e5fec2b7d7a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Background"
          fill
          className="object-cover opacity-15"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-hotel-dark/90" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-16 text-center">
          <p className="font-serif text-lg italic text-hotel-gold">Select</p>
          <h2 className="mt-2 font-sans text-4xl font-bold uppercase tracking-[0.15em] text-white lg:text-5xl">
            Rooms
          </h2>
          <div className="mx-auto mt-4 h-0.5 w-16 bg-hotel-gold" />
        </div>

        {/* Room Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {rooms.map((room) => (
            <div key={room.name} className="group">
              {/* Image Container */}
              <div className="relative overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="relative aspect-[3/4]">
                    <Image
                      src={room.images[0] || 'https://images.unsplash.com/photo-1631049307264-da0ec937c5ea?w=800&h=600&fit=crop&auto=format'}
                      alt={room.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  </div>
                  <div className="relative aspect-[3/4]">
                    <Image
                      src={room.images[1] || room.images[0] || 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop&auto=format'}
                      alt={`${room.name} bathroom`}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  </div>
                </div>

                {/* Room Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                  <div className="flex items-center gap-6 text-white/80">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      <span className="font-sans text-sm">{room.capacity.adults} Guests</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Maximize2 className="h-4 w-4" />
                      <span className="font-sans text-sm">{room.type}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Room Details */}
              <div className="bg-hotel-dark/60 p-6 backdrop-blur-sm">
                <h3 className="font-serif text-2xl font-bold text-white">{room.name}</h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-white/60">
                  {room.description}
                </p>

                {/* Amenities */}
                <div className="mt-4 flex items-center gap-4">
                  {room.amenities.slice(0, 3).map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-1.5 text-white/50"
                    >
                      {amenity === "AC" && <Wind className="h-3.5 w-3.5" />}
                      {amenity === "Wi-Fi" && <Wifi className="h-3.5 w-3.5" />}
                      {amenity === "TV" && <Tv className="h-3.5 w-3.5" />}
                      <span className="font-sans text-xs">{amenity}</span>
                    </div>
                  ))}
                </div>

                {/* Price & Book */}
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-6">
                  <div>
                    <span className="font-serif text-2xl font-bold text-hotel-gold">
                      {"₹"}{room.price.base.toLocaleString("en-IN")}
                    </span>
                    <span className="font-sans text-sm text-white/50"> / night</span>
                  </div>
                  <Link
                    href="#contact"
                    className="flex items-center gap-2 border border-white/20 px-6 py-2.5 font-sans text-xs uppercase tracking-wider text-white transition-all hover:border-hotel-gold hover:bg-hotel-gold"
                  >
                    Book Now
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
