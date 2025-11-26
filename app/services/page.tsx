"use client"

import type React from "react"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { ChevronRight, CheckCircle, Zap } from "lucide-react"
import Link from "next/link"

const services = [
  {
    id: 1,
    icon: "👔",
    title: "Custom Designs",
    price: "Starting from $300",
    duration: "4-6 weeks",
    description:
      "Create your perfect piece with our bespoke customization service. Work directly with our master artisans to design a unique turban or pagri tailored to your preferences, colors, and specifications.",
    features: ["Personal consultation", "Design variations", "Premium materials", "Expert craftsmanship"],
  },
  {
    id: 2,
    icon: "💬",
    title: "Personal Consultations",
    price: "Free (30 min)",
    duration: "Flexible scheduling",
    description:
      "Get expert advice from our heritage specialists. Discuss your needs, occasion, skin tone, and personal style to find the perfect piece. Available via video call or in-person.",
    features: ["Expert guidance", "Style recommendations", "Material consultation", "Care advice"],
  },
  {
    id: 3,
    icon: "💒",
    title: "Wedding Packages",
    price: "Starting from $1,500",
    duration: "Customized timeline",
    description:
      "Complete wedding solutions for grooms and wedding parties. Includes matching sets, coordinated designs, and bulk discounts for multiple pieces. Priority crafting and guaranteed delivery.",
    features: ["Matching sets", "Bulk discounts", "Priority crafting", "Express delivery available"],
  },
  {
    id: 4,
    icon: "🏢",
    title: "Bulk Orders",
    price: "Custom quotes",
    duration: "Varies with quantity",
    description:
      "Special pricing for corporate events, institutions, and large celebrations. Custom branding options available. Dedicated account manager for your order.",
    features: ["Custom quotes", "Volume discounts", "Dedicated support", "Custom branding"],
  },
  {
    id: 5,
    icon: "🧵",
    title: "Alteration & Repair",
    price: "$50-150",
    duration: "1-2 weeks",
    description:
      "Professional alteration and restoration services for your treasured pieces. We handle sizing adjustments, embroidery repairs, and general maintenance to keep your heritage pieces in pristine condition.",
    features: ["Expert repairs", "Size adjustments", "Embroidery restoration", "Professional cleaning"],
  },
  {
    id: 6,
    icon: "📚",
    title: "Heritage Workshops",
    price: "$200 per session",
    duration: "2-3 hours",
    description:
      "Learn the art of traditional headwear styling and heritage appreciation. Interactive workshops covering history, proper wearing techniques, maintenance, and cultural significance.",
    features: ["Expert instruction", "Hands-on practice", "Certificate", "Materials included"],
  },
]

const bookingSteps = [
  {
    number: "01",
    title: "Select Service",
    description: "Choose the service that fits your needs",
  },
  {
    number: "02",
    title: "Pick Date & Time",
    description: "Select your preferred consultation date",
  },
  {
    number: "03",
    title: "Provide Details",
    description: "Share your requirements and preferences",
  },
  {
    number: "04",
    title: "Confirm Booking",
    description: "Receive confirmation and payment details",
  },
]

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState<number | null>(null)
  const [bookingStep, setBookingStep] = useState(1)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        date: "",
        time: "",
        message: "",
      })
      setBookingStep(1)
    }, 3000)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <ChevronRight size={16} />
          <span className="text-foreground">Services</span>
        </div>
      </div>

      {/* Page Header */}
      <div className="bg-gradient-to-br from-primary/5 to-transparent py-12 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-accent font-serif text-lg tracking-widest mb-4">OUR SERVICES</p>
          <h1 className="font-serif text-5xl font-bold text-foreground mb-4">Exclusive Services</h1>
          <p className="text-muted-foreground max-w-2xl text-lg">
            Beyond our exquisite collection, we offer personalized services to enhance your experience with Safa House.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-card border border-border p-8 hover:border-accent hover:shadow-lg transition-all duration-300 cursor-pointer group"
              onClick={() => setSelectedService(selectedService === service.id ? null : service.id)}
            >
              {/* Icon */}
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{service.icon}</div>

              {/* Content */}
              <h3 className="font-serif text-2xl font-bold text-foreground mb-2">{service.title}</h3>
              <div className="flex flex-col gap-2 mb-4">
                <p className="text-accent font-semibold text-sm">{service.price}</p>
                <p className="text-muted-foreground text-sm">{service.duration}</p>
              </div>

              <p className="text-foreground mb-6 leading-relaxed">{service.description}</p>

              {/* Features */}
              {selectedService === service.id && (
                <div className="pt-6 border-t border-border space-y-2">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <CheckCircle size={16} className="text-accent flex-shrink-0" />
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* CTA */}
              <button
                onClick={() => setBookingStep(1)}
                className="w-full mt-6 px-4 py-3 bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
              >
                Book Now
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* How to Book Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-border">
        <p className="text-accent font-serif text-lg tracking-widest mb-4 text-center">HOW IT WORKS</p>
        <h2 className="font-serif text-4xl font-bold text-foreground mb-12 text-center">Simple Booking Process</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {bookingSteps.map((step, idx) => (
            <div key={idx} className="relative">
              <div className="bg-card border border-border p-6 text-center">
                <div className="text-4xl font-serif font-bold text-accent mb-2">{step.number}</div>
                <h3 className="font-serif text-lg font-bold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
              {idx < bookingSteps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-accent/30"></div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Booking Form */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-border">
        <div className="bg-gradient-to-br from-primary/5 to-transparent p-12 border border-border">
          <h2 className="font-serif text-4xl font-bold text-foreground mb-2 text-center">Book Your Service</h2>
          <p className="text-muted-foreground text-center mb-8">
            Fill out the form below and our team will confirm your booking within 24 hours.
          </p>

          {submitted ? (
            <div className="bg-green-50 border border-green-200 rounded p-8 text-center">
              <CheckCircle size={48} className="text-green-600 mx-auto mb-4" />
              <h3 className="font-serif text-xl font-bold text-green-800 mb-2">Booking Request Submitted!</h3>
              <p className="text-green-700">Thank you for your interest. We'll confirm your booking within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Service Selection */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">Select Service *</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Choose a service...</option>
                  {services.map((service) => (
                    <option key={service.id} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Name and Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              {/* Phone and Date */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Preferred Date *</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              {/* Time and Additional Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Preferred Time</label>
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  Additional Details or Requirements
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  placeholder="Tell us more about your needs, preferences, or any specific requirements..."
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full px-6 py-4 bg-primary text-primary-foreground font-semibold text-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              >
                <Zap size={20} />
                Submit Booking Request
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Info Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-border">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl mb-4">📞</div>
            <h3 className="font-serif text-lg font-bold text-foreground mb-2">Direct Call</h3>
            <p className="text-muted-foreground mb-4">Need immediate assistance?</p>
            <a href="tel:+919876543210" className="text-primary font-semibold hover:text-accent transition-colors">
              +91 9876543210
            </a>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">💬</div>
            <h3 className="font-serif text-lg font-bold text-foreground mb-2">WhatsApp</h3>
            <p className="text-muted-foreground mb-4">Quick queries and support</p>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold hover:text-accent transition-colors"
            >
              Message us
            </a>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">📧</div>
            <h3 className="font-serif text-lg font-bold text-foreground mb-2">Email</h3>
            <p className="text-muted-foreground mb-4">Detailed inquiries</p>
            <a
              href="mailto:info@safahouse.com"
              className="text-primary font-semibold hover:text-accent transition-colors"
            >
              info@safahouse.com
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
