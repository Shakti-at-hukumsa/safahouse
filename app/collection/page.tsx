"use client"

import { useState, useMemo } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { ChevronRight, Filter, Heart } from "lucide-react"
import Link from "next/link"

const allProducts = [
  {
    id: 1,
    name: "Royal Maroon Pagri",
    price: 37350,
    image: "/royal-maroon-pagri.jpg",
    category: "Ceremonial",
    type: "Pagri",
    occasion: "Wedding",
    material: "Silk",
    rating: 4.8,
  },
  {
    id: 2,
    name: "Gold Embroidered Safa",
    price: 43160,
    image: "/gold-embroidered-safa.jpg",
    category: "Premium",
    type: "Safa",
    occasion: "Wedding",
    material: "Silk with Gold Thread",
    rating: 4.9,
  },
  {
    id: 3,
    name: "Classic Charcoal Turban",
    price: 31540,
    image: "/charcoal-turban.jpg",
    category: "Traditional",
    type: "Turban",
    occasion: "Casual",
    material: "Cotton",
    rating: 4.6,
  },
  {
    id: 4,
    name: "Festive Maroon & Gold",
    price: 48140,
    image: "/maroon-gold-festive.jpg",
    category: "Wedding",
    type: "Pagri",
    occasion: "Wedding",
    material: "Silk with Embroidery",
    rating: 4.9,
  },
  {
    id: 5,
    name: "Ivory Heritage Turban",
    price: 34860,
    image: "/ivory-heritage-turban.jpg",
    category: "Premium",
    type: "Turban",
    occasion: "Formal",
    material: "Silk",
    rating: 4.7,
  },
  {
    id: 6,
    name: "Deep Maroon Ceremonial",
    price: 53950,
    image: "/deep-maroon-ceremonial.jpg",
    category: "Ceremonial",
    type: "Safa",
    occasion: "Wedding",
    material: "Pure Silk",
    rating: 5.0,
  },
  {
    id: 7,
    name: "Gold Accent Traditional",
    price: 32370,
    image: "/gold-accent-traditional.jpg",
    category: "Traditional",
    type: "Pagri",
    occasion: "Festival",
    material: "Cotton-Silk Blend",
    rating: 4.5,
  },
  {
    id: 8,
    name: "Premium Wedding Safa",
    price: 62250,
    image: "/premium-wedding-safa.jpg",
    category: "Wedding",
    type: "Safa",
    occasion: "Wedding",
    material: "Pure Silk with Gold",
    rating: 5.0,
  },
  {
    id: 9,
    name: "Contemporary Maroon",
    price: 36520,
    image: "/contemporary-maroon.jpg",
    category: "Premium",
    type: "Turban",
    occasion: "Formal",
    material: "Silk",
    rating: 4.7,
  },
  {
    id: 10,
    name: "Festival Gold Pagri",
    price: 39010,
    image: "/festival-gold-pagri.jpg",
    category: "Traditional",
    type: "Pagri",
    occasion: "Festival",
    material: "Cotton",
    rating: 4.6,
  },
  {
    id: 11,
    name: "Luxury Black Turban",
    price: 42330,
    image: "/luxury-black-turban.jpg",
    category: "Premium",
    type: "Turban",
    occasion: "Formal",
    material: "Pure Silk",
    rating: 4.8,
  },
  {
    id: 12,
    name: "Rajasthani Royal Safa",
    price: 56440,
    image: "/rajasthani-royal-safa.jpg",
    category: "Ceremonial",
    type: "Safa",
    occasion: "Wedding",
    material: "Pure Silk with Embroidery",
    rating: 5.0,
  },
]

type FilterOption = string | null

interface Filters {
  category: FilterOption
  type: FilterOption
  occasion: FilterOption
  priceRange: [number, number]
}

export default function CollectionPage() {
  const [filters, setFilters] = useState<Filters>({
    category: null,
    type: null,
    occasion: null,
    priceRange: [0, 80000],
  })
  const [sortBy, setSortBy] = useState("newest")
  const [showFilters, setShowFilters] = useState(false)
  const [favorites, setFavorites] = useState<number[]>([])

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    const result = allProducts.filter((product) => {
      if (filters.category && product.category !== filters.category) return false
      if (filters.type && product.type !== filters.type) return false
      if (filters.occasion && product.occasion !== filters.occasion) return false
      if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) return false
      return true
    })

    // Sort
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        result.sort((a, b) => b.price - a.price)
        break
      case "rating":
        result.sort((a, b) => b.rating - a.rating)
        break
      default:
        break
    }

    return result
  }, [filters, sortBy])

  const handleFilterChange = (filterType: keyof Filters, value: any) => {
    setFilters((prev) => ({
      ...prev,
      [filterType]: prev[filterType] === value ? null : value,
    }))
  }

  const resetFilters = () => {
    setFilters({
      category: null,
      type: null,
      occasion: null,
      priceRange: [0, 80000],
    })
  }

  const toggleFavorite = (productId: number) => {
    setFavorites((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]))
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <a href="/" className="hover:text-primary transition-colors">
            Home
          </a>
          <ChevronRight size={16} />
          <span className="text-foreground">Collection</span>
        </div>
      </div>

      {/* Page Header */}
      <div className="bg-gradient-to-br from-primary/5 to-transparent py-12 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-accent font-serif text-lg tracking-widest mb-4">OUR COLLECTION</p>
          <h1 className="font-serif text-5xl font-bold text-foreground mb-4">Discover Our Masterpieces</h1>
          <p className="text-muted-foreground max-w-2xl text-lg">
            Browse our complete collection of handcrafted Rajasthani headwear, each piece a testament to artisanal
            excellence.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className={`lg:w-64 ${showFilters ? "block" : "hidden"} lg:block`}>
            <div className="sticky top-24 bg-card p-6 border border-border space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg font-bold">Filters</h3>
                <button
                  onClick={resetFilters}
                  className="text-xs text-accent hover:text-primary transition-colors font-medium"
                >
                  Reset
                </button>
              </div>

              {/* Category Filter */}
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground text-sm">Category</h4>
                {["Ceremonial", "Premium", "Traditional", "Wedding"].map((cat) => (
                  <label key={cat} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.category === cat}
                      onChange={() => handleFilterChange("category", cat)}
                      className="w-4 h-4 accent-primary"
                    />
                    <span className="text-sm text-foreground">{cat}</span>
                  </label>
                ))}
              </div>

              {/* Type Filter */}
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground text-sm">Type</h4>
                {["Pagri", "Safa", "Turban"].map((type) => (
                  <label key={type} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.type === type}
                      onChange={() => handleFilterChange("type", type)}
                      className="w-4 h-4 accent-primary"
                    />
                    <span className="text-sm text-foreground">{type}</span>
                  </label>
                ))}
              </div>

              {/* Occasion Filter */}
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground text-sm">Occasion</h4>
                {["Wedding", "Festival", "Formal", "Casual"].map((occ) => (
                  <label key={occ} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.occasion === occ}
                      onChange={() => handleFilterChange("occasion", occ)}
                      className="w-4 h-4 accent-primary"
                    />
                    <span className="text-sm text-foreground">{occ}</span>
                  </label>
                ))}
              </div>

              {/* Price Range */}
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground text-sm">Price Range</h4>
                <div className="space-y-2">
                  <input
                    type="range"
                    min={0}
                    max={80000}
                    value={filters.priceRange[1]}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        priceRange: [prev.priceRange[0], Number.parseInt(e.target.value)],
                      }))
                    }
                    className="w-full accent-primary"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>₹{filters.priceRange[0].toLocaleString("en-IN")}</span>
                    <span>₹{filters.priceRange[1].toLocaleString("en-IN")}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Products Section */}
          <div className="flex-1">
            {/* Top Bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
              <p className="text-muted-foreground text-sm">
                Showing <span className="font-semibold text-foreground">{filteredProducts.length}</span> products
              </p>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full sm:w-auto">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 border border-border hover:border-accent transition-colors"
                >
                  <Filter size={18} />
                  Filters
                </button>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="group bg-card hover:shadow-lg transition-all duration-300">
                    {/* Image Container */}
                    <Link href={`/product/${product.id}`}>
                      <div className="relative overflow-hidden bg-muted h-80 mb-4">
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-4 right-4 bg-accent text-foreground px-3 py-1 text-xs font-semibold">
                          {product.category}
                        </div>
                        <div className="absolute bottom-4 left-4 bg-secondary/90 text-secondary-foreground px-3 py-1 text-xs font-semibold flex items-center gap-1">
                          ★ {product.rating}
                        </div>
                      </div>
                    </Link>

                    {/* Product Info */}
                    <div className="space-y-3">
                      <p className="text-accent font-serif text-sm tracking-wider">{product.type.toUpperCase()}</p>
                      <h3 className="font-serif text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-xs text-muted-foreground">{product.material}</p>
                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <p className="font-serif text-xl font-bold text-primary">
                          ₹{product.price.toLocaleString("en-IN")}
                        </p>
                        <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>

                    {/* Favorite Heart Button */}
                    <div className="mt-4 flex gap-2">
                      <button
                        onClick={() => toggleFavorite(product.id)}
                        className="flex-1 px-4 py-2 border border-border hover:border-accent transition-colors flex items-center justify-center gap-2 font-medium text-sm"
                      >
                        <Heart
                          size={18}
                          fill={favorites.includes(product.id) ? "currentColor" : "none"}
                          className={favorites.includes(product.id) ? "text-accent" : "text-foreground"}
                        />
                        {favorites.includes(product.id) ? "Saved" : "Save"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-muted-foreground text-lg">No products found matching your filters.</p>
                <button
                  onClick={resetFilters}
                  className="mt-6 px-6 py-2 bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
