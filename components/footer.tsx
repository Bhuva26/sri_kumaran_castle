import Link from "next/link"
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-hotel-dark">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="#home" className="flex flex-col">
              <span className="font-serif text-2xl font-bold text-white">
                Sri Kumaran
              </span>
              <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-hotel-gold">
                Castle Inn
              </span>
            </Link>
            <p className="mt-4 font-sans text-sm leading-relaxed text-white/50">
              Your premium destination for comfort and hospitality in Thiruchengode.
              Experience the perfect blend of tradition and modern luxury.
            </p>
            <div className="mt-6 flex gap-4">
              {[
                { icon: Facebook, label: "Facebook" },
                { icon: Instagram, label: "Instagram" },
                { icon: Twitter, label: "Twitter" },
              ].map(({ icon: Icon, label }) => (
                <Link
                  key={label}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center border border-white/10 text-white/40 transition-all hover:border-hotel-gold hover:text-hotel-gold"
                  aria-label={label}
                >
                  <Icon className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-sans text-sm font-medium uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <div className="mt-1 h-0.5 w-8 bg-hotel-gold" />
            <nav className="mt-6 flex flex-col gap-3">
              {[
                { name: "Home", href: "#home" },
                { name: "About Us", href: "#about" },
                { name: "Our Rooms", href: "#rooms" },
                { name: "Amenities", href: "#amenities" },
                { name: "Gallery", href: "#gallery" },
                { name: "Contact", href: "#contact" },
              ].map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="font-sans text-sm text-white/50 transition-colors hover:text-hotel-gold"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Room Types */}
          <div>
            <h4 className="font-sans text-sm font-medium uppercase tracking-wider text-white">
              Our Rooms
            </h4>
            <div className="mt-1 h-0.5 w-8 bg-hotel-gold" />
            <nav className="mt-6 flex flex-col gap-3">
              {[
                "Standard Room",
                "Deluxe Room",
                "Premier Room",
                "Family Suite",
              ].map((room) => (
                <Link
                  key={room}
                  href="#rooms"
                  className="font-sans text-sm text-white/50 transition-colors hover:text-hotel-gold"
                >
                  {room}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sans text-sm font-medium uppercase tracking-wider text-white">
              Reach Us
            </h4>
            <div className="mt-1 h-0.5 w-8 bg-hotel-gold" />
            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-hotel-gold" />
                <p className="font-sans text-sm text-white/50">
                  Main Road, Thiruchengode - 637211, Tamil Nadu
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-hotel-gold" />
                <p className="font-sans text-sm text-white/50">+91 4286 123456</p>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-hotel-gold" />
                <p className="font-sans text-sm text-white/50">
                  info@srikumarancastle.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 sm:flex-row">
          <p className="font-sans text-xs text-white/30">
            {"© 2026 Sri Kumaran Castle Inn. All rights reserved."}
          </p>
          <p className="font-sans text-xs text-white/30">
            Designed with care in Thiruchengode
          </p>
        </div>
      </div>
    </footer>
  )
}
