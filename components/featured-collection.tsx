"use client"
import { ChevronRight } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Royal Maroon Pagri",
    price: "₹37,350",
    image: "/traditional-maroon-turban-pagri-rajasthani.jpg",
    category: "Ceremonial",
  },
  {
    id: 2,
    name: "Gold Embroidered Safa",
    price: "₹43,160",
    image: "/gold-embroidered-turban-safa-luxury-headwear.jpg",
    category: "Premium",
  },
  {
    id: 3,
    name: "Classic Charcoal Turban",
    price: "₹31,540",
    image: "/charcoal-black-turban-traditional-headwear.jpg",
    category: "Traditional",
  },
  {
    id: 4,
    name: "Festive Maroon & Gold",
    price: "₹48,140",
    image: "/maroon-gold-festive-turban-wedding-rajasthani.jpg",
    category: "Wedding",
  },
]

export default function FeaturedCollection() {
  return (
    <section className="py-20 bg-gradient-to-r from-primary to-primary/80" style={{ backgroundImage: 'url("/bg3.png")', backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-white font-serif text-lg tracking-widest mb-4">OUR COLLECTION</p>
          <h2 className="text-white font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">Handcrafted Masterpieces</h2>
          <p className="text-white max-w-2xl mx-auto text-lg">
            Each piece in our collection represents generations of artisanal expertise and dedication to preserving
            Rajasthani heritage.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {products.map((product) => (
            <div key={product.id} className="group bg-card hover:shadow-lg transition-all duration-300 p-4">
              {/* Image Container */}
              <div className="relative overflow-hidden bg-muted h-80 mb-4">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-accent text-foreground px-3 py-1 text-xs font-semibold">
                  {product.category}
                </div>
              </div>

              {/* Product Info */}
              <div className="space-y-3">
                <p className="text-accent font-serif text-sm tracking-wider">{product.category.toUpperCase()}</p>
                <h3 className="font-serif text-lg font-bold text-foreground">{product.name}</h3>
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <p className="font-serif text-xl font-bold text-primary">{product.price}</p>
                  <button className="text-primary hover:text-accent transition-colors">
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <button className="px-12 py-4 bg-secondary text-secondary-foreground font-serif font-bold text-lg hover:opacity-90 transition-opacity inline-flex items-center gap-2">
            View Full Collection
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  )
}
