"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { ChevronRight } from "lucide-react"
import Link from "next/link"

const team = [
  {
    name: "Rajesh Singh",
    role: "Master Artisan & Founder",
    bio: "With 30 years of experience in traditional weaving, Rajesh founded Safa House to preserve and celebrate Rajasthani heritage craftsmanship.",
    image: "/placeholder.svg?key=a1b2c",
  },
  {
    name: "Priya Kumari",
    role: "Heritage Specialist",
    bio: "Priya ensures every piece meets our exacting standards of quality. Her eye for detail is unmatched in the industry.",
    image: "/placeholder.svg?key=d3e4f",
  },
  {
    name: "Vikram Patel",
    role: "Design Director",
    bio: "Vikram bridges traditional designs with contemporary aesthetics, creating pieces that honor heritage while appealing to modern sensibilities.",
    image: "/placeholder.svg?key=g5h6i",
  },
  {
    name: "Anjali Sharma",
    role: "Customer Relations",
    bio: "Anjali ensures every customer experience is exceptional, providing personalized guidance from consultation to delivery.",
    image: "/placeholder.svg?key=j7k8l",
  },
]

const values = [
  {
    icon: "🎨",
    title: "Authenticity",
    description: "We preserve and celebrate centuries-old Rajasthani weaving traditions in every piece we create.",
  },
  {
    icon: "✨",
    title: "Excellence",
    description: "Premium materials and meticulous craftsmanship ensure every Safa House creation is a masterpiece.",
  },
  {
    icon: "❤️",
    title: "Heritage",
    description: "We support traditional artisans and help preserve cultural traditions for future generations.",
  },
  {
    icon: "🤝",
    title: "Customer First",
    description: "Your satisfaction and experience are at the heart of everything we do.",
  },
]

const timeline = [
  {
    year: "1994",
    title: "Foundation",
    description: "Safa House founded with a vision to preserve traditional Rajasthani craftsmanship.",
  },
  {
    year: "2003",
    title: "Recognition",
    description: "Received national award for excellence in traditional textile craftsmanship.",
  },
  {
    year: "2010",
    title: "Expansion",
    description: "Expanded operations and opened direct studio to ensure quality control.",
  },
  {
    year: "2018",
    title: "Digital Launch",
    description: "Launched online platform to reach customers worldwide while maintaining artisanal quality.",
  },
]

export default function AboutPage() {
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
          <span className="text-foreground">About</span>
        </div>
      </div>

      {/* Page Header */}
      <div className="bg-gradient-to-br from-primary/5 to-transparent py-12 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-accent font-serif text-lg tracking-widest mb-4">OUR STORY</p>
          <h1 className="font-serif text-5xl font-bold text-foreground mb-4">About Safa House</h1>
          <p className="text-muted-foreground max-w-2xl text-lg">
            Preserving heritage, celebrating elegance, and supporting traditional artisans through exquisite handcrafted
            creations.
          </p>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6">Three Decades of Excellence</h2>
            <p className="text-foreground mb-4 leading-relaxed">
              Since 1994, Safa House has been dedicated to creating exceptional Rajasthani headwear that honors
              centuries of artisanal tradition. What began as a passion for preserving traditional craftsmanship has
              grown into a respected institution known for uncompromising quality and authenticity.
            </p>
            <p className="text-foreground mb-6 leading-relaxed">
              Every piece we create tells a story of heritage, skill, and dedication. Our master artisans work with the
              finest materials, using traditional techniques passed down through generations, to craft pieces that are
              not just accessories, but cultural masterpieces.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
            >
              Book a Consultation
              <ChevronRight size={18} />
            </Link>
          </div>
          <div className="bg-muted aspect-square flex items-center justify-center">
            <img src="/placeholder.svg?key=story" alt="Safa House heritage" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-border">
        <div className="text-center mb-12">
          <p className="text-accent font-serif text-lg tracking-widest mb-4">OUR VALUES</p>
          <h2 className="font-serif text-4xl font-bold text-foreground">What Drives Us</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, idx) => (
            <div key={idx} className="bg-card border border-border p-6 hover:border-accent transition-colors">
              <div className="text-5xl mb-4">{value.icon}</div>
              <h3 className="font-serif text-lg font-bold text-foreground mb-3">{value.title}</h3>
              <p className="text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-border">
        <div className="text-center mb-12">
          <p className="text-accent font-serif text-lg tracking-widest mb-4">OUR JOURNEY</p>
          <h2 className="font-serif text-4xl font-bold text-foreground">Milestones</h2>
        </div>
        <div className="space-y-8">
          {timeline.map((item, idx) => (
            <div key={idx} className="flex gap-8 items-start">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center w-24 h-24 rounded-full bg-primary text-primary-foreground">
                  <span className="font-serif text-2xl font-bold">{item.year}</span>
                </div>
              </div>
              <div className="flex-1 pt-2">
                <h3 className="font-serif text-2xl font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Team Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-border">
        <div className="text-center mb-12">
          <p className="text-accent font-serif text-lg tracking-widest mb-4">OUR TEAM</p>
          <h2 className="font-serif text-4xl font-bold text-foreground">Meet the Experts</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, idx) => (
            <div key={idx} className="text-center">
              <div className="mb-6 overflow-hidden bg-muted h-64">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-serif text-xl font-bold text-foreground mb-1">{member.name}</h3>
              <p className="text-accent font-semibold text-sm mb-3">{member.role}</p>
              <p className="text-muted-foreground text-sm">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-primary text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="font-serif text-5xl font-bold mb-2">30+</div>
              <p className="text-lg opacity-90">Years of Excellence</p>
            </div>
            <div>
              <div className="font-serif text-5xl font-bold mb-2">500+</div>
              <p className="text-lg opacity-90">Happy Customers</p>
            </div>
            <div>
              <div className="font-serif text-5xl font-bold mb-2">50+</div>
              <p className="text-lg opacity-90">Master Artisans</p>
            </div>
            <div>
              <div className="font-serif text-5xl font-bold mb-2">100%</div>
              <p className="text-lg opacity-90">Handcrafted Quality</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
