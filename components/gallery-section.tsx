"use client"

import { useState } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop&auto=format", alt: "Hotel Exterior", category: "Exterior" },
  { src: "https://images.unsplash.com/photo-1631049307264-da0ec937c5ea?w=800&h=600&fit=crop&auto=format", alt: "Standard Room", category: "Rooms" },
  { src: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=600&fit=crop&auto=format", alt: "Deluxe Room", category: "Rooms" },
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop&auto=format", alt: "Restaurant", category: "Dining" },
  { src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop&auto=format", alt: "Premier Room", category: "Rooms" },
  { src: "https://images.unsplash.com/photo-1469371670267-7bce6788c59f?w=800&h=600&fit=crop&auto=format", alt: "Banquet Hall", category: "Events" },
  { src: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=600&fit=crop&auto=format", alt: "Hotel Lobby", category: "Exterior" },
  { src: "https://images.unsplash.com/photo-1564013799919-ab600027ffcac?w=800&h=600&fit=crop&auto=format", alt: "Family Suite", category: "Rooms" },
  { src: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=600&fit=crop&auto=format", alt: "Swimming Pool", category: "Amenities" },
  { src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop&auto=format", alt: "Premium Bathroom", category: "Rooms" },
  { src: "https://images.unsplash.com/photo-1497366214047-f4e703df368b?w=800&h=600&fit=crop&auto=format", alt: "Conference Room", category: "Events" },
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop&auto=format", alt: "Fine Dining", category: "Dining" },
]

const categories = ["All", "Rooms", "Exterior", "Dining", "Events", "Amenities"]

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filteredImages =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory)

  const openLightbox = (index: number) => setLightboxIndex(index)
  const closeLightbox = () => setLightboxIndex(null)

  const nextImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredImages.length)
    }
  }

  const prevImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(
        (lightboxIndex - 1 + filteredImages.length) % filteredImages.length
      )
    }
  }

  return (
    <section id="gallery" className="bg-muted py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-12 text-center">
          <p className="font-serif text-lg italic text-hotel-gold">Explore</p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-foreground lg:text-4xl">
            Photo Gallery
          </h2>
          <div className="mx-auto mt-4 h-0.5 w-16 bg-hotel-gold" />
        </div>

        {/* Category Filter */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 font-sans text-xs uppercase tracking-wider transition-all ${
                activeCategory === cat
                  ? "bg-hotel-gold text-white"
                  : "border border-border text-muted-foreground hover:border-hotel-gold hover:text-hotel-gold"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredImages.map((image, index) => (
            <button
              key={`${image.src}-${index}`}
              onClick={() => openLightbox(index)}
              className="group relative aspect-[4/3] overflow-hidden"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-hotel-dark/0 transition-all duration-300 group-hover:bg-hotel-dark/60">
                <div className="flex h-full flex-col items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <p className="font-sans text-xs uppercase tracking-wider text-hotel-gold">
                    {image.category}
                  </p>
                  <p className="mt-1 font-serif text-lg text-white">{image.alt}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
          <button
            onClick={closeLightbox}
            className="absolute right-4 top-4 text-white/70 hover:text-white"
            aria-label="Close lightbox"
          >
            <X className="h-8 w-8" />
          </button>
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-10 w-10" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white"
            aria-label="Next image"
          >
            <ChevronRight className="h-10 w-10" />
          </button>
          <div className="relative h-[80vh] w-full max-w-4xl">
            <Image
              src={filteredImages[lightboxIndex].src}
              alt={filteredImages[lightboxIndex].alt}
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>
          <p className="absolute bottom-8 left-1/2 -translate-x-1/2 font-serif text-lg text-white">
            {filteredImages[lightboxIndex].alt}
          </p>
        </div>
      )}
    </section>
  )
}
