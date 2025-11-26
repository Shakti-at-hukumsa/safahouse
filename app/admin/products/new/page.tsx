"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"

export default function NewProductPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "Ceremonial",
    type: "Pagri",
    occasion: "Wedding",
    material: "",
    rating: "5",
    stock: "",
    description: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] New product submitted:", formData)
    router.push("/admin/dashboard")
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="max-w-2xl mx-auto px-4 py-12">
        {/* Back Button */}
        <Link href="/admin/dashboard" className="flex items-center gap-2 text-primary hover:text-accent mb-8">
          <ChevronLeft size={20} />
          Back to Dashboard
        </Link>

        <div className="bg-card border border-border p-8">
          <h1 className="font-serif text-3xl font-bold text-foreground mb-6">Add New Product</h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Product Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="e.g., Royal Maroon Pagri"
              />
            </div>

            {/* Price */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Price (INR)</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="e.g., 37350"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option>Ceremonial</option>
                <option>Premium</option>
                <option>Traditional</option>
                <option>Wedding</option>
              </select>
            </div>

            {/* Type */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Type</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option>Pagri</option>
                <option>Safa</option>
                <option>Turban</option>
              </select>
            </div>

            {/* Occasion */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Occasion</label>
              <select
                name="occasion"
                value={formData.occasion}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option>Wedding</option>
                <option>Festival</option>
                <option>Formal</option>
                <option>Casual</option>
              </select>
            </div>

            {/* Material */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Material</label>
              <input
                type="text"
                name="material"
                value={formData.material}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="e.g., Premium Silk"
              />
            </div>

            {/* Stock */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Stock Quantity</label>
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="e.g., 10"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-2 border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Product description..."
              />
            </div>

            {/* Submit Button */}
            <div className="flex gap-4 pt-6">
              <button
                type="submit"
                className="flex-1 px-6 py-3 bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
              >
                Add Product
              </button>
              <Link
                href="/admin/dashboard"
                className="flex-1 px-6 py-3 border border-border text-foreground font-semibold hover:bg-muted transition-colors text-center"
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  )
}
