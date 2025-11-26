"use client"
import { ChevronRight } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-cover bg-center overflow-hidden" style={{ backgroundImage: 'linear-gradient(to bottom right, rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.5)), url("/bg2.png")' }}>
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl -ml-32 -mb-32"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center min-h-screen">
          {/* Left Content */}
          <div className="flex flex-col justify-center space-y-8">
            <div className="space-y-4">
              <p className="text-accent font-serif text-lg tracking-widest">WELCOME TO SHEKHAWAT SAFA HOUSE</p>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
                Royalty Reimagined
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
                Discover the art of traditional Rajasthani headwear. Each piece is handcrafted with meticulous attention
                to detail, blending heritage with contemporary elegance.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="px-8 py-4 bg-primary text-primary-foreground font-serif font-bold text-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                Explore Collection
                <ChevronRight size={20} />
              </button>
              <button className="px-8 py-4 border-2 border-primary text-primary font-serif font-bold text-lg hover:bg-primary/5 transition-colors">
                Book Consultation
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-col sm:flex-row gap-8 pt-8">
              <div>
                <p className="text-3xl font-serif font-bold text-primary">20+</p>
                <p className="text-sm text-muted-foreground">Years of Craftsmanship</p>
              </div>
              <div>
                <p className="text-3xl font-serif font-bold text-primary">500+</p>
                <p className="text-sm text-muted-foreground">Happy Customers</p>
              </div>
              <div>
                <p className="text-3xl font-serif font-bold text-primary">100%</p>
                <p className="text-sm text-muted-foreground">Handcrafted Quality</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="hidden md:flex justify-center items-center">
            <div className="relative w-full h-full max-h-96 md:max-h-full flex items-center justify-center">
              <div className="absolute inset-0 rounded-lg"></div>
              <img
                src="/bg1.png"
                alt="Luxury Rajasthani headwear"
                className="relative z-10 max-h-full max-w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
