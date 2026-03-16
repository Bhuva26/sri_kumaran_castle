import {
  Wifi,
  Car,
  UtensilsCrossed,
  Wind,
  ShieldCheck,
  Tv,
  Coffee,
  Sparkles,
} from "lucide-react"

const amenities = [
  {
    icon: Wind,
    title: "Air Conditioned",
    description: "All rooms are fully air conditioned for your comfort throughout the year.",
  },
  {
    icon: Wifi,
    title: "Free Wi-Fi",
    description: "High-speed complimentary internet access available across the property.",
  },
  {
    icon: UtensilsCrossed,
    title: "Multi-Cuisine Restaurant",
    description: "Savor authentic South Indian and North Indian cuisine at our in-house restaurant.",
  },
  {
    icon: Car,
    title: "Free Parking",
    description: "Spacious and secure parking facility available for all our guests.",
  },
  {
    icon: ShieldCheck,
    title: "24/7 Security",
    description: "Round-the-clock security with CCTV surveillance for your peace of mind.",
  },
  {
    icon: Tv,
    title: "LED TV",
    description: "Flat screen LED televisions with satellite channels in every room.",
  },
  {
    icon: Coffee,
    title: "Room Service",
    description: "24-hour room service to cater to your needs at any time of the day.",
  },
  {
    icon: Sparkles,
    title: "Banquet Hall",
    description: "Elegant banquet hall perfect for weddings, receptions, and corporate events.",
  },
]

export function AmenitiesSection() {
  return (
    <section id="amenities" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-16 text-center">
          <p className="font-serif text-lg italic text-hotel-gold">Our Services</p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-foreground lg:text-4xl">
            Hotel Amenities
          </h2>
          <div className="mx-auto mt-4 h-0.5 w-16 bg-hotel-gold" />
          <p className="mx-auto mt-6 max-w-2xl font-sans text-sm leading-relaxed text-muted-foreground">
            We provide a wide range of amenities to ensure your stay is comfortable,
            convenient, and memorable.
          </p>
        </div>

        {/* Amenities Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {amenities.map((amenity) => (
            <div
              key={amenity.title}
              className="group border border-border bg-card p-8 text-center transition-all duration-300 hover:border-hotel-gold hover:shadow-lg"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center border border-hotel-gold/20 transition-all duration-300 group-hover:bg-hotel-gold">
                <amenity.icon className="h-7 w-7 text-hotel-gold transition-colors group-hover:text-white" />
              </div>
              <h3 className="mt-6 font-serif text-lg font-semibold text-card-foreground">
                {amenity.title}
              </h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-muted-foreground">
                {amenity.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
