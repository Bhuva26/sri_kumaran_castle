import Image from "next/image"
import Link from "next/link"
import { ChevronRight } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image Side */}
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=1000&fit=crop"
                alt="Sri Kumaran Castle Inn Lobby"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 bg-hotel-dark p-6 text-white md:p-8 lg:-right-10">
              <p className="font-serif text-4xl font-bold text-hotel-gold">15+</p>
              <p className="mt-1 font-sans text-sm uppercase tracking-wider text-white/70">
                Years of Service
              </p>
            </div>
          </div>

          {/* Content Side */}
          <div>
            <p className="font-serif text-lg italic text-hotel-gold">About Us</p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-foreground lg:text-4xl">
              A Legacy of Warm Hospitality in Thiruchengode
            </h2>
            <div className="mt-2 h-0.5 w-16 bg-hotel-gold" />
            <p className="mt-6 font-sans leading-relaxed text-muted-foreground">
              Sri Kumaran Castle Inn is a premier hospitality destination located in the
              heart of Thiruchengode, Tamil Nadu. With over 15 years of dedicated service,
              we have established ourselves as the preferred choice for both business and
              leisure travelers.
            </p>
            <p className="mt-4 font-sans leading-relaxed text-muted-foreground">
              Our commitment to excellence is reflected in every aspect of our service -
              from our elegantly appointed rooms to our world-class dining experiences.
              We blend traditional Tamil hospitality with modern comforts to create
              unforgettable stays for our guests.
            </p>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-3 gap-6">
              {[
                { number: "50+", label: "Luxury Rooms" },
                { number: "1000+", label: "Happy Guests" },
                { number: "4.5", label: "Star Rating" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-serif text-2xl font-bold text-hotel-gold lg:text-3xl">
                    {stat.number}
                  </p>
                  <p className="mt-1 font-sans text-xs uppercase tracking-wider text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <Link
              href="#rooms"
              className="mt-8 inline-flex items-center bg-hotel-gold px-8 py-3 font-sans text-sm uppercase tracking-wider text-white transition-all hover:bg-hotel-gold/90"
            >
              Discover More
              <ChevronRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
