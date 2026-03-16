"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, Phone } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Rooms", href: "#rooms" },
  { name: "Amenities", href: "#amenities" },
  { name: "Gallery", href: "#gallery" },
  { name: "Contact", href: "#contact" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { user, logout } = useAuth()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-hotel-dark/95 backdrop-blur-sm shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link href="#home" className="flex flex-col items-start">
          <span className="font-serif text-2xl font-bold tracking-wide text-white lg:text-3xl">
            Sri Kumaran
          </span>
          <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-hotel-gold">
            Castle Inn
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-sans uppercase tracking-wider text-white/80 transition-colors hover:text-hotel-gold"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Booking Button */}
        <div className="hidden lg:flex items-center gap-4">
          {user ? (
            <>
              <span className="text-sm text-white/80">
                Welcome, {user.name}
              </span>
              <button
                onClick={() => logout()}
                className="flex items-center gap-2 text-sm text-white/80 hover:text-hotel-gold transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="flex items-center gap-2 text-sm text-white/80 hover:text-hotel-gold transition-colors"
            >
              Login
            </Link>
          )}
          <Link
            href="tel:+914286123456"
            className="flex items-center gap-2 text-sm text-white/80 hover:text-hotel-gold transition-colors"
          >
            <Phone className="h-4 w-4" />
            <span>+91 4286 123456</span>
          </Link>
          <Link
            href="#contact"
            className="bg-hotel-gold px-6 py-2.5 text-sm font-sans uppercase tracking-wider text-white transition-all hover:bg-hotel-gold/90"
          >
            Book Now
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="text-white lg:hidden"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="bg-hotel-dark/98 backdrop-blur-md lg:hidden">
          <nav className="flex flex-col items-center gap-6 px-6 py-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-sm font-sans uppercase tracking-wider text-white/80 transition-colors hover:text-hotel-gold"
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/login"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-sm font-sans uppercase tracking-wider text-white/80 transition-colors hover:text-hotel-gold"
            >
              Login
            </Link>
            <Link
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-2 bg-hotel-gold px-8 py-3 text-sm font-sans uppercase tracking-wider text-white transition-all hover:bg-hotel-gold/90"
            >
              Book Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
