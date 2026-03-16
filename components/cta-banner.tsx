import Image from "next/image"
import Link from "next/link"
import { ChevronRight } from "lucide-react"

export function CtaBanner() {
  return (
    <section className="relative py-20 lg:py-28">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1469371670267-7bce6788c59f?w=1200&h=800&fit=crop&auto=format"
          alt="Banquet Hall"
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-hotel-dark/75" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <p className="font-serif text-lg italic text-hotel-gold">Special Events</p>
        <h2 className="mt-3 font-serif text-3xl font-bold text-white lg:text-5xl text-balance">
          Host Your Dream Event With Us
        </h2>
        <p className="mx-auto mt-6 max-w-2xl font-sans text-base leading-relaxed text-white/70">
          From grand weddings to corporate meetings, our banquet hall and conference
          facilities are designed to make your events truly memorable. Let us handle the
          details while you create lasting memories.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="#contact"
            className="bg-hotel-gold px-8 py-3 font-sans text-sm uppercase tracking-wider text-white transition-all hover:bg-hotel-gold/90"
          >
            Plan Your Event
            <ChevronRight className="ml-2 inline-block h-4 w-4" />
          </Link>
          <Link
            href="#gallery"
            className="border border-white/30 px-8 py-3 font-sans text-sm uppercase tracking-wider text-white transition-all hover:border-hotel-gold hover:bg-hotel-gold"
          >
            View Gallery
          </Link>
        </div>
      </div>
    </section>
  )
}
