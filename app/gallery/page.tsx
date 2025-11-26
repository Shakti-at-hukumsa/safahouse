"use client"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { ChevronRight, X, ChevronLeft } from "lucide-react"
import Link from "next/link"

const galleryImages = [
  {
    id: 1,
    title: "Royal Wedding Collection",
    category: "Customer Creations",
    image: "/placeholder.svg?key=h4k8n",
    description: "A stunning maroon and gold ensemble created for a royal wedding celebration.",
  },
  {
    id: 2,
    title: "Artisan at Work",
    category: "Behind the Scenes",
    image: "/placeholder.svg?key=j2p9l",
    description: "Master weaver crafting intricate patterns on traditional looms.",
  },
  {
    id: 3,
    title: "Festival Elegance",
    category: "Customer Creations",
    image: "/placeholder.svg?key=m5t3w",
    description: "Customer wearing our festival collection at Diwali celebrations.",
  },
  {
    id: 4,
    title: "Gold Thread Details",
    category: "Behind the Scenes",
    image: "/placeholder.svg?key=q8v2x",
    description: "Close-up of intricate gold embroidery work showcasing artisan skill.",
  },
  {
    id: 5,
    title: "Groom's Perfect Moment",
    category: "Customer Creations",
    image: "/placeholder.svg?key=r1f6s",
    description: "Groom in our premium wedding safa, radiating confidence and elegance.",
  },
  {
    id: 6,
    title: "Loom Mastery",
    category: "Behind the Scenes",
    image: "/placeholder.svg?key=s9h4k",
    description: "Traditional loom setup used to weave each piece with precision.",
  },
  {
    id: 7,
    title: "Formal Event Styling",
    category: "Customer Creations",
    image: "/placeholder.svg?key=t3j7p",
    description: "Customer styled in our classic charcoal turban for formal event.",
  },
  {
    id: 8,
    title: "Quality Inspection",
    category: "Behind the Scenes",
    image: "/placeholder.svg?key=u6n1m",
    description: "Artisan carefully inspecting finished piece for quality assurance.",
  },
  {
    id: 9,
    title: "Festival Celebrations",
    category: "Customer Creations",
    image: "/placeholder.svg?key=v2q5l",
    description: "Group wearing our collection at cultural festival celebration.",
  },
  {
    id: 10,
    title: "Thread Selection",
    category: "Behind the Scenes",
    image: "/placeholder.svg?key=w7r8k",
    description: "Selecting premium silk and gold threads for upcoming collection.",
  },
  {
    id: 11,
    title: "Engagement Attire",
    category: "Customer Creations",
    image: "/placeholder.svg?key=x4s9j",
    description: "Groom-to-be in our royal collection for engagement ceremony.",
  },
  {
    id: 12,
    title: "Packaging Excellence",
    category: "Behind the Scenes",
    image: "/placeholder.svg?key=y1t2h",
    description: "Carefully packaging each masterpiece for safe delivery to customers.",
  },
]

type CategoryType = "All" | "Customer Creations" | "Behind the Scenes"

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>("All")
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const filteredImages =
    selectedCategory === "All" ? galleryImages : galleryImages.filter((img) => img.category === selectedCategory)

  const currentIndex = selectedImage !== null ? filteredImages.findIndex((img) => img.id === selectedImage) : -1

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setSelectedImage(filteredImages[currentIndex - 1].id)
    }
  }

  const handleNext = () => {
    if (currentIndex < filteredImages.length - 1) {
      setSelectedImage(filteredImages[currentIndex + 1].id)
    }
  }

  const currentImage = filteredImages.find((img) => img.id === selectedImage)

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
          <span className="text-foreground">Gallery</span>
        </div>
      </div>

      {/* Page Header */}
      <div className="bg-gradient-to-br from-primary/5 to-transparent py-12 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-accent font-serif text-lg tracking-widest mb-4">OUR GALLERY</p>
          <h1 className="font-serif text-5xl font-bold text-foreground mb-4">Visual Heritage</h1>
          <p className="text-muted-foreground max-w-2xl text-lg">
            Explore our collection through stunning photography showcasing customer moments and the artisanal
            craftsmanship behind every Safa House masterpiece.
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap gap-4 mb-12 justify-center">
          {(["All", "Customer Creations", "Behind the Scenes"] as CategoryType[]).map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 font-semibold transition-all ${
                selectedCategory === category
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-transparent border-2 border-border text-foreground hover:border-accent"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              onClick={() => setSelectedImage(image.id)}
              className="group relative overflow-hidden bg-muted aspect-square cursor-pointer"
            >
              <img
                src={image.image || "/placeholder.svg"}
                alt={image.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <h3 className="font-serif text-lg font-bold text-white mb-1">{image.title}</h3>
                <p className="text-sm text-gray-200 mb-2">{image.category}</p>
                <p className="text-xs text-gray-300">{image.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage !== null && currentImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
          onClick={() => setSelectedImage(null)}
        >
          {/* Close Button */}
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 p-2 text-white hover:bg-white/10 transition-colors z-50"
          >
            <X size={28} />
          </button>

          {/* Image Container */}
          <div
            className="flex flex-col items-center gap-6 max-w-4xl w-full px-4 sm:px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full bg-muted flex items-center justify-center max-h-96 sm:max-h-screen">
              <img
                src={currentImage.image || "/placeholder.svg"}
                alt={currentImage.title}
                className="max-w-full max-h-full object-contain"
              />

              {/* Navigation Arrows */}
              {currentIndex > 0 && (
                <button
                  onClick={handlePrevious}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 transition-colors text-white"
                >
                  <ChevronLeft size={24} />
                </button>
              )}

              {currentIndex < filteredImages.length - 1 && (
                <button
                  onClick={handleNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 transition-colors text-white"
                >
                  <ChevronRight size={24} />
                </button>
              )}
            </div>

            {/* Image Info */}
            <div className="text-center text-white w-full">
              <h2 className="font-serif text-2xl font-bold mb-2">{currentImage.title}</h2>
              <p className="text-accent font-semibold mb-2">{currentImage.category}</p>
              <p className="text-gray-300 max-w-2xl">{currentImage.description}</p>
              <p className="text-sm text-gray-400 mt-4">
                {currentIndex + 1} / {filteredImages.length}
              </p>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-2 overflow-x-auto pb-4 w-full justify-center">
              {filteredImages.map((img) => (
                <button
                  key={img.id}
                  onClick={() => setSelectedImage(img.id)}
                  className={`flex-shrink-0 w-16 h-16 overflow-hidden border-2 transition-all ${
                    img.id === selectedImage ? "border-accent" : "border-white/30 hover:border-white/60"
                  }`}
                >
                  <img src={img.image || "/placeholder.svg"} alt={img.title} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Call to Action */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-border">
        <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground p-12 text-center">
          <h2 className="font-serif text-3xl font-bold mb-4">Inspire Your Own Story</h2>
          <p className="text-lg mb-8 opacity-90">
            See yourself wearing one of our masterpieces at your special moment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/collection"
              className="px-8 py-4 bg-accent text-accent-foreground font-semibold hover:opacity-90 transition-opacity"
            >
              Explore Collection
            </Link>
            <button className="px-8 py-4 border-2 border-primary-foreground text-primary-foreground font-semibold hover:bg-primary-foreground/10 transition-colors">
              Book Consultation
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
