"use client"

import { useState } from "react"
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react"
import { useContactForm } from "@/hooks/use-contact"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    checkin: "",
    checkout: "",
    guests: "1",
    roomType: "standard",
    message: "",
  })
  
  const { sendContactForm, isLoading, error, success, resetForm } = useContactForm()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const contactData = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      subject: `Booking Inquiry - ${formData.roomType} room`,
      message: `Check-in: ${formData.checkin}\nCheck-out: ${formData.checkout}\nGuests: ${formData.guests}\n\nMessage: ${formData.message}`,
      type: "inquiry"
    }
    
    sendContactForm(contactData)
    
    // Reset form on success
    if (success) {
      setFormData({
        name: "",
        email: "",
        phone: "",
        checkin: "",
        checkout: "",
        guests: "1",
        roomType: "standard",
        message: "",
      })
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    resetForm()
  }

  return (
    <section id="contact" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-16 text-center">
          <p className="font-serif text-lg italic text-hotel-gold">Get in Touch</p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-foreground lg:text-4xl">
            Contact & Booking
          </h2>
          <div className="mx-auto mt-4 h-0.5 w-16 bg-hotel-gold" />
          
          {/* Success Message */}
          {success && (
            <div className="mt-6 rounded-lg bg-green-500/10 border border-green-500/20 p-4">
              <p className="text-green-600 font-medium">Message sent successfully! We'll get back to you soon.</p>
            </div>
          )}
          
          {/* Error Message */}
          {error && (
            <div className="mt-6 rounded-lg bg-red-500/10 border border-red-500/20 p-4">
              <p className="text-red-600 font-medium">{error}</p>
            </div>
          )}
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-2xl font-bold text-foreground">
              Sri Kumaran Castle Inn
            </h3>
            <p className="mt-4 font-sans leading-relaxed text-muted-foreground">
              Located in the heart of Thiruchengode, near the famous Ardhanareeswarar
              Temple. Our hotel is easily accessible and provides a comfortable base for
              exploring the region.
            </p>

            <div className="mt-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-hotel-gold/10">
                  <MapPin className="h-5 w-5 text-hotel-gold" />
                </div>
                <div>
                  <p className="font-sans text-sm font-medium text-foreground">Address</p>
                  <p className="mt-1 font-sans text-sm text-muted-foreground">
                    Main Road, Near Bus Stand,
                    <br />
                    Thiruchengode - 637211,
                    <br />
                    Namakkal District, Tamil Nadu, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-hotel-gold/10">
                  <Phone className="h-5 w-5 text-hotel-gold" />
                </div>
                <div>
                  <p className="font-sans text-sm font-medium text-foreground">Phone</p>
                  <p className="mt-1 font-sans text-sm text-muted-foreground">
                    +91 4286 123456
                    <br />
                    +91 98765 43210
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-hotel-gold/10">
                  <Mail className="h-5 w-5 text-hotel-gold" />
                </div>
                <div>
                  <p className="font-sans text-sm font-medium text-foreground">Email</p>
                  <p className="mt-1 font-sans text-sm text-muted-foreground">
                    info@srikumarancastle.com
                    <br />
                    booking@srikumarancastle.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-hotel-gold/10">
                  <Clock className="h-5 w-5 text-hotel-gold" />
                </div>
                <div>
                  <p className="font-sans text-sm font-medium text-foreground">
                    Check-in / Check-out
                  </p>
                  <p className="mt-1 font-sans text-sm text-muted-foreground">
                    Check-in: 12:00 PM
                    <br />
                    Check-out: 11:00 AM
                  </p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="mt-8 aspect-video overflow-hidden border border-border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3913.2!2d77.9!3d11.38!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDIyJzQ4LjAiTiA3N8KwNTQnMDAuMCJF!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sri Kumaran Castle Inn Location"
              />
            </div>
          </div>

          {/* Booking Form */}
          <div className="bg-hotel-dark p-8 lg:p-10">
            <h3 className="font-serif text-2xl font-bold text-white">
              Book Your Stay
            </h3>
            <p className="mt-2 font-sans text-sm text-white/60">
              Fill in the details below and we will get back to you shortly.
            </p>

            {success ? (
              <div className="mt-8 flex flex-col items-center justify-center py-12 text-center">
                <div className="flex h-16 w-16 items-center justify-center bg-hotel-gold/20">
                  <Send className="h-8 w-8 text-hotel-gold" />
                </div>
                <p className="mt-4 font-serif text-xl text-white">Thank You!</p>
                <p className="mt-2 font-sans text-sm text-white/60">
                  Your booking request has been received. We will contact you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div>
                  <label className="font-sans text-xs uppercase tracking-wider text-white/50">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="mt-2 w-full border-b border-white/20 bg-transparent px-0 py-2 font-sans text-sm text-white outline-none transition-colors focus:border-hotel-gold"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="font-sans text-xs uppercase tracking-wider text-white/50">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="mt-2 w-full border-b border-white/20 bg-transparent px-0 py-2 font-sans text-sm text-white outline-none transition-colors focus:border-hotel-gold"
                    />
                  </div>
                  <div>
                    <label className="font-sans text-xs uppercase tracking-wider text-white/50">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="mt-2 w-full border-b border-white/20 bg-transparent px-0 py-2 font-sans text-sm text-white outline-none transition-colors focus:border-hotel-gold"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="font-sans text-xs uppercase tracking-wider text-white/50">
                      Check-in Date
                    </label>
                    <input
                      type="date"
                      name="checkin"
                      value={formData.checkin}
                      onChange={handleChange}
                      required
                      className="mt-2 w-full border-b border-white/20 bg-transparent px-0 py-2 font-sans text-sm text-white outline-none transition-colors focus:border-hotel-gold [color-scheme:dark]"
                    />
                  </div>
                  <div>
                    <label className="font-sans text-xs uppercase tracking-wider text-white/50">
                      Check-out Date
                    </label>
                    <input
                      type="date"
                      name="checkout"
                      value={formData.checkout}
                      onChange={handleChange}
                      required
                      className="mt-2 w-full border-b border-white/20 bg-transparent px-0 py-2 font-sans text-sm text-white outline-none transition-colors focus:border-hotel-gold [color-scheme:dark]"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="font-sans text-xs uppercase tracking-wider text-white/50">
                      Guests
                    </label>
                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="mt-2 w-full border-b border-white/20 bg-transparent px-0 py-2 font-sans text-sm text-white outline-none transition-colors focus:border-hotel-gold"
                    >
                      <option value="1" className="bg-hotel-dark">1 Guest</option>
                      <option value="2" className="bg-hotel-dark">2 Guests</option>
                      <option value="3" className="bg-hotel-dark">3 Guests</option>
                      <option value="4" className="bg-hotel-dark">4 Guests</option>
                      <option value="5" className="bg-hotel-dark">5+ Guests</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-sans text-xs uppercase tracking-wider text-white/50">
                      Room Type
                    </label>
                    <select
                      name="roomType"
                      value={formData.roomType}
                      onChange={handleChange}
                      className="mt-2 w-full border-b border-white/20 bg-transparent px-0 py-2 font-sans text-sm text-white outline-none transition-colors focus:border-hotel-gold"
                    >
                      <option value="standard" className="bg-hotel-dark">Standard Room</option>
                      <option value="deluxe" className="bg-hotel-dark">Deluxe Room</option>
                      <option value="premier" className="bg-hotel-dark">Premier Room</option>
                      <option value="family" className="bg-hotel-dark">Family Suite</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-sans text-xs uppercase tracking-wider text-white/50">
                    Special Requests
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={3}
                    className="mt-2 w-full border-b border-white/20 bg-transparent px-0 py-2 font-sans text-sm text-white outline-none transition-colors focus:border-hotel-gold resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-hotel-gold py-3 font-sans text-sm uppercase tracking-wider text-white transition-all hover:bg-hotel-gold/90 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/20 border-t-white"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Booking Request
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
