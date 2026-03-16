"use client"

import { useState, useEffect, useCallback } from "react"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Rajesh Kumar",
    location: "Chennai",
    rating: 5,
    text: "Absolutely wonderful stay! The rooms were spotless, the staff was incredibly helpful, and the food was authentic and delicious. Sri Kumaran Castle Inn truly understands hospitality.",
  },
  {
    name: "Priya Venkatesh",
    location: "Coimbatore",
    rating: 5,
    text: "We hosted our daughter's wedding reception here and it was perfect. The banquet hall was beautifully decorated, and the catering team went above and beyond. Highly recommended!",
  },
  {
    name: "Suresh Babu",
    location: "Bangalore",
    rating: 4,
    text: "Great location in Thiruchengode, clean rooms, and excellent South Indian breakfast. The staff made us feel at home. Will definitely visit again on our next trip.",
  },
  {
    name: "Meena Devi",
    location: "Salem",
    rating: 5,
    text: "The best hotel in Thiruchengode by far. We stay here every time we visit the Ardhanareeswarar Temple. The Deluxe rooms are spacious and the AC works perfectly.",
  },
]

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0)

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length)
  }, [])

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }, [])

  useEffect(() => {
    const interval = setInterval(next, 5000)
    return () => clearInterval(interval)
  }, [next])

  return (
    <section className="relative overflow-hidden bg-hotel-dark py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-6 text-center">
        {/* Header */}
        <p className="font-serif text-lg italic text-hotel-gold">Testimonials</p>
        <h2 className="mt-3 font-serif text-3xl font-bold text-white lg:text-4xl">
          What Our Guests Say
        </h2>
        <div className="mx-auto mt-4 h-0.5 w-16 bg-hotel-gold" />

        {/* Testimonial Card */}
        <div className="mt-12">
          <Quote className="mx-auto h-10 w-10 text-hotel-gold/30" />
          <p className="mt-6 font-sans text-lg leading-relaxed text-white/80 md:text-xl">
            {`"${testimonials[current].text}"`}
          </p>

          {/* Stars */}
          <div className="mt-6 flex items-center justify-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < testimonials[current].rating
                    ? "fill-hotel-gold text-hotel-gold"
                    : "text-white/20"
                }`}
              />
            ))}
          </div>

          <p className="mt-4 font-serif text-lg font-semibold text-white">
            {testimonials[current].name}
          </p>
          <p className="mt-1 font-sans text-sm text-white/50">
            {testimonials[current].location}
          </p>
        </div>

        {/* Navigation */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            onClick={prev}
            className="flex h-10 w-10 items-center justify-center border border-white/20 text-white/60 transition-all hover:border-hotel-gold hover:text-hotel-gold"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`h-2 w-2 rounded-full transition-all ${
                  index === current ? "bg-hotel-gold w-6" : "bg-white/20"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="flex h-10 w-10 items-center justify-center border border-white/20 text-white/60 transition-all hover:border-hotel-gold hover:text-hotel-gold"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
