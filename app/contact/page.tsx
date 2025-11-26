"use client"

import type React from "react"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { ChevronRight, Mail, Phone, MapPin, Clock, Send } from "lucide-react"
import Link from "next/link"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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
        subject: "",
        message: "",
      })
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
          <span className="text-foreground">Contact</span>
        </div>
      </div>

      {/* Page Header */}
      <div className="bg-gradient-to-br from-primary/5 to-transparent py-12 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-accent font-serif text-lg tracking-widest mb-4">GET IN TOUCH</p>
          <h1 className="font-serif text-5xl font-bold text-foreground mb-4">Contact Us</h1>
          <p className="text-muted-foreground max-w-2xl text-lg">
            Have questions about our products or services? We'd love to hear from you. Reach out anytime.
          </p>
        </div>
      </div>

      {/* Contact Info Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {/* Phone */}
          <div className="bg-card border border-border p-8 text-center hover:border-accent transition-colors">
            <Phone size={32} className="text-accent mx-auto mb-4" />
            <h3 className="font-serif text-lg font-bold text-foreground mb-2">Phone</h3>
            <p className="text-muted-foreground mb-4">Call us for immediate assistance</p>
            <a href="tel:+919876543210" className="text-primary font-semibold hover:text-accent transition-colors">
              +91 9876543210
            </a>
          </div>

          {/* Email */}
          <div className="bg-card border border-border p-8 text-center hover:border-accent transition-colors">
            <Mail size={32} className="text-accent mx-auto mb-4" />
            <h3 className="font-serif text-lg font-bold text-foreground mb-2">Email</h3>
            <p className="text-muted-foreground mb-4">Email us for detailed inquiries</p>
            <a
              href="mailto:info@safahouse.com"
              className="text-primary font-semibold hover:text-accent transition-colors"
            >
              info@safahouse.com
            </a>
          </div>

          {/* WhatsApp */}
          <div className="bg-card border border-border p-8 text-center hover:border-accent transition-colors">
            <div className="text-4xl mx-auto mb-4">💬</div>
            <h3 className="font-serif text-lg font-bold text-foreground mb-2">WhatsApp</h3>
            <p className="text-muted-foreground mb-4">Quick messages and support</p>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold hover:text-accent transition-colors"
            >
              Message us
            </a>
          </div>

          {/* Hours */}
          <div className="bg-card border border-border p-8 text-center hover:border-accent transition-colors">
            <Clock size={32} className="text-accent mx-auto mb-4" />
            <h3 className="font-serif text-lg font-bold text-foreground mb-2">Hours</h3>
            <p className="text-muted-foreground text-sm mb-2">Mon - Sat: 10 AM - 7 PM</p>
            <p className="text-muted-foreground text-sm">Sunday: Closed</p>
          </div>
        </div>

        {/* Contact Form & Map */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <h2 className="font-serif text-3xl font-bold text-foreground mb-8">Send us a Message</h2>

            {submitted ? (
              <div className="bg-green-50 border border-green-200 rounded p-8 text-center">
                <div className="text-5xl mb-4">✓</div>
                <h3 className="font-serif text-xl font-bold text-green-800 mb-2">Message Sent!</h3>
                <p className="text-green-700">
                  Thank you for reaching out. We'll respond to your inquiry within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Name *</label>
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

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Email *</label>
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

                {/* Phone */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="How can we help?"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    placeholder="Tell us more about your inquiry..."
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full px-6 py-4 bg-primary text-primary-foreground font-semibold text-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  <Send size={20} />
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Info & Map */}
          <div className="space-y-8">
            <div>
              <h3 className="font-serif text-2xl font-bold text-foreground mb-4">Location</h3>
              <div className="flex items-start gap-4 mb-6">
                <MapPin size={24} className="text-accent flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-foreground">Safa House Heritage Studio</p>
                  <p className="text-muted-foreground">123 Rajasthani Heritage Lane</p>
                  <p className="text-muted-foreground">Jaipur, Rajasthan 302001</p>
                  <p className="text-muted-foreground">India</p>
                </div>
              </div>

              <div className="bg-muted h-64 rounded overflow-hidden">
                <img src="/placeholder.svg?key=map" alt="Store location" className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Additional Info */}
            <div className="bg-card border border-border p-6">
              <h4 className="font-serif text-lg font-bold text-foreground mb-4">Visit Us</h4>
              <p className="text-foreground mb-4">
                Experience our collection in person at our heritage studio. Our team is ready to assist you with
                personalized consultations and styling advice.
              </p>
              <div className="space-y-2 text-sm">
                <p className="flex items-center gap-2 text-foreground">
                  <Clock size={16} className="text-accent" />
                  <span>Monday - Saturday: 10 AM - 7 PM</span>
                </p>
                <p className="flex items-center gap-2 text-foreground">
                  <Clock size={16} className="text-accent" />
                  <span>Sunday: Closed</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQs Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-border">
        <div className="text-center mb-12">
          <p className="text-accent font-serif text-lg tracking-widest mb-4">FREQUENTLY ASKED</p>
          <h2 className="font-serif text-4xl font-bold text-foreground">Common Questions</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              q: "How long does delivery take?",
              a: "Standard delivery takes 7-10 business days. Express delivery options are available for rush orders.",
            },
            {
              q: "Can I customize my order?",
              a: "Yes! We offer complete customization services. Contact our team to discuss your specific requirements.",
            },
            {
              q: "What is your return policy?",
              a: "We offer 30-day returns on all products. Items must be in original condition with tags attached.",
            },
            {
              q: "Do you offer bulk orders?",
              a: "We provide special pricing and dedicated support for bulk and corporate orders.",
            },
            {
              q: "How should I care for my piece?",
              a: "Dry clean only. Store in a cool, dry place using acid-free tissue. Avoid direct sunlight.",
            },
            {
              q: "Do you ship internationally?",
              a: "Yes, we ship worldwide. International shipping rates and delivery times vary by location.",
            },
          ].map((item, idx) => (
            <div key={idx} className="bg-card border border-border p-6">
              <h4 className="font-serif text-lg font-bold text-foreground mb-3">{item.q}</h4>
              <p className="text-muted-foreground">{item.a}</p>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}
