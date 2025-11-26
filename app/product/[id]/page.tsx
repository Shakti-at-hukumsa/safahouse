"use client"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { ChevronRight, Heart, Share2, Star } from "lucide-react"
import Link from "next/link"

const productData: Record<string, any> = {
  "1": {
    id: 1,
    name: "Royal Maroon Pagri",
    price: 37350,
    rating: 4.8,
    reviewCount: 24,
    category: "Ceremonial",
    type: "Pagri",
    occasion: "Wedding",
    material: "Premium Silk",
    color: "Deep Maroon",
    dimensions: "3.5m length × 0.8m width",
    stock: 8,
    images: [
      "/placeholder.svg?key=av78h",
      "/placeholder.svg?key=iksgt",
      "/placeholder.svg?key=35yql",
      "/placeholder.svg?key=1gdnt",
    ],
    description: `Experience the opulence of our Royal Maroon Pagri, a masterpiece of traditional Rajasthani craftsmanship. This exquisite ceremonial headwear is meticulously handwoven using premium silk threads, featuring intricate gold embroidery patterns that reflect centuries of royal heritage.

Perfect for weddings, formal celebrations, and special occasions, each piece is individually crafted by our master artisans. The deep maroon color symbolizes royalty and elegance, making it an ideal choice for those who appreciate traditional luxury.`,
    features: [
      "Hand-woven premium silk",
      "Intricate gold thread embroidery",
      "Traditional Rajasthani patterns",
      "Perfect drape and fit",
      "Breathable and comfortable",
      "Dry clean recommended",
    ],
    careInstructions: [
      "Dry clean only",
      "Store in cool, dry place",
      "Avoid direct sunlight",
      "Use acid-free tissue for storage",
      "Handle with care to preserve embroidery",
    ],
    reviewList: [
      {
        author: "Rajesh Kumar",
        rating: 5,
        date: "2024-10-15",
        text: "Absolutely stunning! The craftsmanship is exceptional. Wore it for my wedding and received countless compliments.",
      },
      {
        author: "Vikram Singh",
        rating: 5,
        date: "2024-10-10",
        text: "Worth every penny. The quality and attention to detail are unmatched. Highly recommend!",
      },
      {
        author: "Arjun Patel",
        rating: 4,
        date: "2024-09-28",
        text: "Beautiful piece, great quality. Took a bit longer to arrive but was well packaged.",
      },
    ],
    relatedProducts: [2, 4, 6],
  },
  "2": {
    id: 2,
    name: "Gold Embroidered Safa",
    price: 43160,
    rating: 4.9,
    reviewCount: 31,
    category: "Premium",
    type: "Safa",
    occasion: "Wedding",
    material: "Silk with Gold Thread",
    color: "Maroon with Gold",
    dimensions: "4m length × 0.9m width",
    stock: 5,
    images: [
      "/placeholder.svg?key=iksgt",
      "/placeholder.svg?key=35yql",
      "/placeholder.svg?key=1gdnt",
      "/placeholder.svg?key=av78h",
    ],
    description: "Luxurious Safa with premium gold embroidery.",
    features: ["Premium silk", "Gold embroidery", "Handcrafted", "Durable"],
    careInstructions: ["Dry clean only", "Store carefully"],
    reviewList: [],
    relatedProducts: [1, 4, 8],
  },
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = productData[params.id] || productData["1"]
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [isFavorite, setIsFavorite] = useState(false)

  const handleBookNow = () => {
    const whatsappNumber = "8690208471"
    const message = `Hi! I'm interested in booking:\n\n*${product.name}*\nPrice: ₹${product.price.toLocaleString("en-IN")}\nQuantity: ${quantity}\nColor: ${product.color}\nMaterial: ${product.material}\n\nPlease provide availability and booking details.`
    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, "_blank")
  }

  const relatedProducts = [
    { id: 1, name: "Royal Maroon Pagri", price: 37350, image: "/placeholder.svg?key=av78h" },
    { id: 2, name: "Gold Embroidered Safa", price: 43160, image: "/placeholder.svg?key=iksgt" },
    { id: 4, name: "Festive Maroon & Gold", price: 48140, image: "/placeholder.svg?key=1gdnt" },
    { id: 6, name: "Deep Maroon Ceremonial", price: 53950, image: "/placeholder.svg?key=k5t6s" },
  ]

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
          <Link href="/collection" className="hover:text-primary transition-colors">
            Collection
          </Link>
          <ChevronRight size={16} />
          <span className="text-foreground">{product.name}</span>
        </div>
      </div>

      {/* Main Product Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="bg-muted aspect-square overflow-hidden flex items-center justify-center">
              <img
                src={product.images[selectedImage] || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((img: string, idx: number) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`aspect-square overflow-hidden border-2 transition-all ${
                    selectedImage === idx ? "border-primary" : "border-border"
                  }`}
                >
                  <img src={img || "/placeholder.svg"} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            {/* Header */}
            <div>
              <p className="text-accent font-serif text-sm tracking-wider mb-2">{product.category.toUpperCase()}</p>
              <h1 className="font-serif text-4xl font-bold text-foreground mb-4">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < Math.floor(product.rating) ? "fill-accent text-accent" : "text-muted"}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.rating} ({product.reviewCount} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-4xl font-bold text-primary">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>
                <span className="text-sm text-muted-foreground">
                  {product.stock > 0 ? (
                    <span className="text-green-600 font-medium">In Stock ({product.stock})</span>
                  ) : (
                    <span className="text-red-600 font-medium">Out of Stock</span>
                  )}
                </span>
              </div>
            </div>

            {/* Details */}
            <div className="space-y-3 pb-8 border-b border-border">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Material</p>
                  <p className="font-semibold text-foreground">{product.material}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Color</p>
                  <p className="font-semibold text-foreground">{product.color}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Type</p>
                  <p className="font-semibold text-foreground">{product.type}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Occasion</p>
                  <p className="font-semibold text-foreground">{product.occasion}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Dimensions</p>
                <p className="font-semibold text-foreground">{product.dimensions}</p>
              </div>
            </div>

            {/* Features */}
            <div>
              <h3 className="font-serif text-lg font-bold text-foreground mb-4">Key Features</h3>
              <ul className="space-y-2">
                {product.features.map((feature: string, idx: number) => (
                  <li key={idx} className="flex items-center gap-3 text-foreground">
                    <span className="w-2 h-2 bg-accent rounded-full"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Purchase Section */}
            <div className="space-y-4 pt-8 border-t border-border">
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-border">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 10))}
                    className="px-4 py-2 hover:bg-muted transition-colors"
                  >
                    − 10
                  </button>
                  <span className="px-6 py-2 font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 10)}
                    className="px-4 py-2 hover:bg-muted transition-colors"
                  >
                    + 10
                  </button>
                </div>
                <button
                  onClick={handleBookNow}
                  disabled={product.stock === 0}
                  className="flex-1 px-6 py-3 bg-primary text-primary-foreground font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  📞 Book Now on WhatsApp
                </button>
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="px-6 py-3 border-2 border-border hover:border-accent transition-colors"
                >
                  <Heart
                    size={20}
                    fill={isFavorite ? "currentColor" : "none"}
                    className={isFavorite ? "text-accent" : ""}
                  />
                </button>
              </div>
            </div>

            {/* Share */}
            <div className="flex items-center gap-3 pt-4 border-t border-border">
              <span className="text-sm text-muted-foreground">Share:</span>
              <button className="p-2 hover:bg-muted rounded-full transition-colors">
                <Share2 size={18} className="text-foreground" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-border">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-4">About This Product</h2>
            <p className="text-foreground whitespace-pre-line leading-relaxed mb-8">{product.description}</p>

            <h3 className="font-serif text-lg font-bold text-foreground mb-4">Care Instructions</h3>
            <ul className="space-y-2 mb-8">
              {product.careInstructions.map((instruction: string, idx: number) => (
                <li key={idx} className="flex items-start gap-3 text-foreground">
                  <span className="text-accent mt-1">•</span>
                  <span>{instruction}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Reviews Summary */}
          <div className="bg-card p-6 border border-border h-fit">
            <h3 className="font-serif text-lg font-bold text-foreground mb-4">Customer Reviews</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-semibold text-foreground">{product.rating}/5</span>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={i < Math.floor(product.rating) ? "fill-accent text-accent" : "text-muted"}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">Based on {product.reviewCount} reviews</p>
              </div>
              <button className="w-full px-4 py-2 border border-border hover:bg-muted transition-colors text-sm font-medium">
                View All Reviews
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      {product.reviewList && product.reviewList.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-border">
          <h2 className="font-serif text-2xl font-bold text-foreground mb-8">Recent Reviews</h2>
          <div className="space-y-6">
            {product.reviewList.map((review: any, idx: number) => (
              <div key={idx} className="pb-6 border-b border-border last:border-b-0">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold text-foreground">{review.author}</p>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            className={i < review.rating ? "fill-accent text-accent" : "text-muted"}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">{review.date}</span>
                    </div>
                  </div>
                </div>
                <p className="text-foreground text-sm">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Related Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-border">
        <h2 className="font-serif text-2xl font-bold text-foreground mb-8">Suggestions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {relatedProducts.map((related) => (
            <Link
              key={related.id}
              href={`/product/${related.id}`}
              className="group bg-card hover:shadow-lg transition-all duration-300"
            >
              <div className="relative overflow-hidden bg-muted h-64 mb-4">
                <img
                  src={related.image || "/placeholder.svg"}
                  alt={related.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="font-serif font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                {related.name}
              </h3>
              <p className="font-serif text-lg font-bold text-primary">₹{related.price.toLocaleString("en-IN")}</p>
            </Link>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}
