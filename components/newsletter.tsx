"use client"

import type React from "react"

import { useState } from "react"

export default function Newsletter() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setEmail("")
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section className="py-20 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="font-serif text-lg tracking-widest mb-4 opacity-90">STAY UPDATED</p>
        <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Exclusive Offers & New Collections</h2>
        <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
          Subscribe to our newsletter and be the first to discover our latest designs, special offers, and exclusive
          events.
        </p>

        {/* Newsletter Form */}
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 px-6 py-4 bg-primary-foreground text-foreground placeholder-muted-foreground font-medium focus:outline-none"
          />
          <button
            type="submit"
            className="px-8 py-4 bg-accent text-accent-foreground font-serif font-bold hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            Subscribe
          </button>
        </form>

        {submitted && <p className="mt-4 text-accent font-medium">Thank you for subscribing!</p>}

        <p className="text-sm opacity-75 mt-6">We respect your privacy. Unsubscribe anytime.</p>
      </div>
    </section>
  )
}
