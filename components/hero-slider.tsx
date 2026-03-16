"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"

const slides = [
  {
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=2070&h=1170&fit=crop&auto=format",
    alt: "Luxury Hotel",
    subtitle: "Welcome to",
    title: "LUXURY",
    description: "Experience royal hospitality in heart of Thiruchengode",
    cta: "Explore Rooms",
    href: "#rooms",
  },
  {
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=2070&h=1170&fit=crop&auto=format",
    alt: "Comfort Hotel",
    subtitle: "Discover",
    title: "COMFORT",
    description: "Where tradition meets modern elegance",
    cta: "View Amenities",
    href: "#amenities",
  },
  {
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=2070&h=1170&fit=crop&auto=format",
    alt: "Family Hotel",
    subtitle: "Celebrate with",
    title: "FAMILY",
    description: "Create unforgettable memories with your loved ones",
    cta: "View Family Rooms",
    href: "#rooms",
  },
]

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return
      setIsAnimating(true)
      setCurrentSlide(index)
      setTimeout(() => setIsAnimating(false), 800)
    },
    [isAnimating]
  )

  const nextSlide = useCallback(() => {
    goToSlide((currentSlide + 1) % slides.length)
  }, [currentSlide, goToSlide])

  const prevSlide = useCallback(() => {
    goToSlide((currentSlide - 1 + slides.length) % slides.length)
  }, [currentSlide, goToSlide])

  useEffect(() => {
    const interval = setInterval(nextSlide, 6000)
    return () => clearInterval(interval)
  }, [nextSlide])

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            className="object-cover"
            priority={index === 0}
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-20 flex h-full flex-col items-center justify-center px-6 text-center">
        <p
          className={`font-serif text-lg italic text-hotel-gold transition-all duration-700 md:text-xl ${
            !isAnimating ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          {slides[currentSlide].subtitle}
        </p>
        <h1
          className={`mt-4 font-sans text-5xl font-bold uppercase tracking-[0.3em] text-white transition-all duration-700 delay-100 md:text-7xl lg:text-8xl ${
            !isAnimating ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          {slides[currentSlide].title}
        </h1>
        <p
          className={`mt-6 max-w-xl font-sans text-base text-white/80 transition-all duration-700 delay-200 md:text-lg ${
            !isAnimating ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          {slides[currentSlide].description}
        </p>
        <Link
          href={slides[currentSlide].href}
          className={`mt-8 border border-white/40 px-8 py-3 font-sans text-sm uppercase tracking-widest text-white transition-all duration-700 delay-300 hover:border-hotel-gold hover:bg-hotel-gold ${
            !isAnimating ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          {slides[currentSlide].cta}
          <ChevronRight className="ml-2 inline-block h-4 w-4" />
        </Link>
      </div>

      {/* Social Links - Left Side */}
      <div className="absolute left-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-4 lg:flex">
        {["Facebook", "Twitter", "Instagram"].map((social) => (
          <Link
            key={social}
            href="#"
            className="text-xs uppercase tracking-widest text-white/50 transition-colors hover:text-hotel-gold"
            style={{ writingMode: "vertical-rl" }}
          >
            {social}
          </Link>
        ))}
      </div>

      {/* Navigation Arrows */}
      <div className="absolute bottom-8 right-8 z-20 flex gap-2">
        <button
          onClick={prevSlide}
          className="flex h-10 w-10 items-center justify-center border border-white/30 text-white transition-all hover:border-hotel-gold hover:bg-hotel-gold"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={nextSlide}
          className="flex h-10 w-10 items-center justify-center border border-white/30 text-white transition-all hover:border-hotel-gold hover:bg-hotel-gold"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2.5 w-2.5 rounded-full transition-all ${
              index === currentSlide ? "bg-hotel-gold w-8" : "bg-white/40"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
