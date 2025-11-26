"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"

export default function NewFilterPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: "",
    category: "Category",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] New filter submitted:", formData)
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
          <h1 className="font-serif text-3xl font-bold text-foreground mb-6">Add New Filter</h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Filter Category */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Filter Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option>Category</option>
                <option>Type</option>
                <option>Occasion</option>
              </select>
            </div>

            {/* Filter Name */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Filter Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="e.g., Ceremonial, Pagri, Wedding"
              />
            </div>

            {/* Submit Button */}
            <div className="flex gap-4 pt-6">
              <button
                type="submit"
                className="flex-1 px-6 py-3 bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
              >
                Add Filter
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
