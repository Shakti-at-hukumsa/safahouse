"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Plus, LogOut, Edit2, Trash2 } from "lucide-react"
import Link from "next/link"

interface Product {
  id: number
  name: string
  price: number
  category: string
  type: string
  occasion: string
  material: string
  rating: number
  stock: number
}

interface Filter {
  id: string
  name: string
  value: string
  category: string
}

export default function AdminDashboard() {
  const [isAuthed, setIsAuthed] = useState(false)
  const [products, setProducts] = useState<Product[]>([])
  const [filters, setFilters] = useState<Filter[]>([])
  const [activeTab, setActiveTab] = useState("products")
  const router = useRouter()

  useEffect(() => {
    const auth = localStorage.getItem("adminAuth")
    if (!auth) {
      router.push("/admin/login")
    } else {
      setIsAuthed(true)
      loadProducts()
      loadFilters()
    }
  }, [router])

  const loadProducts = () => {
    const sampleProducts: Product[] = [
      {
        id: 1,
        name: "Royal Maroon Pagri",
        price: 37350,
        category: "Ceremonial",
        type: "Pagri",
        occasion: "Wedding",
        material: "Silk",
        rating: 4.8,
        stock: 8,
      },
      {
        id: 2,
        name: "Gold Embroidered Safa",
        price: 43160,
        category: "Premium",
        type: "Safa",
        occasion: "Wedding",
        material: "Silk with Gold Thread",
        rating: 4.9,
        stock: 5,
      },
      {
        id: 3,
        name: "Classic Charcoal Turban",
        price: 31540,
        category: "Traditional",
        type: "Turban",
        occasion: "Casual",
        material: "Cotton",
        rating: 4.6,
        stock: 12,
      },
    ]
    setProducts(sampleProducts)
  }

  const loadFilters = () => {
    const sampleFilters: Filter[] = [
      { id: "cat1", name: "Ceremonial", value: "Ceremonial", category: "Category" },
      { id: "cat2", name: "Premium", value: "Premium", category: "Category" },
      { id: "cat3", name: "Traditional", value: "Traditional", category: "Category" },
      { id: "type1", name: "Pagri", value: "Pagri", category: "Type" },
      { id: "type2", name: "Safa", value: "Safa", category: "Type" },
      { id: "type3", name: "Turban", value: "Turban", category: "Type" },
      { id: "occ1", name: "Wedding", value: "Wedding", category: "Occasion" },
      { id: "occ2", name: "Festival", value: "Festival", category: "Occasion" },
      { id: "occ3", name: "Formal", value: "Formal", category: "Occasion" },
    ]
    setFilters(sampleFilters)
  }

  const handleLogout = () => {
    localStorage.removeItem("adminAuth")
    router.push("/admin/login")
  }

  const deleteProduct = (id: number) => {
    setProducts(products.filter((p) => p.id !== id))
  }

  const deleteFilter = (id: string) => {
    setFilters(filters.filter((f) => f.id !== id))
  }

  if (!isAuthed) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Admin Header */}
      <div className="bg-primary text-primary-foreground py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <h1 className="font-serif text-3xl font-bold">Admin Dashboard</h1>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 bg-primary-foreground/20 hover:bg-primary-foreground/30 rounded transition-colors"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Tab Navigation */}
        <div className="flex gap-4 border-b border-border mb-8">
          <button
            onClick={() => setActiveTab("products")}
            className={`px-6 py-3 font-semibold transition-colors border-b-2 ${
              activeTab === "products"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            Products
          </button>
          <button
            onClick={() => setActiveTab("filters")}
            className={`px-6 py-3 font-semibold transition-colors border-b-2 ${
              activeTab === "filters"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            Filters
          </button>
        </div>

        {/* Products Tab */}
        {activeTab === "products" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-bold text-foreground">Manage Products</h2>
              <Link
                href="/admin/products/new"
                className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
              >
                <Plus size={20} />
                Add New Product
              </Link>
            </div>

            <div className="bg-card border border-border overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-muted">
                  <tr>
                    <th className="px-6 py-3 text-left font-semibold text-foreground">Name</th>
                    <th className="px-6 py-3 text-left font-semibold text-foreground">Price</th>
                    <th className="px-6 py-3 text-left font-semibold text-foreground">Category</th>
                    <th className="px-6 py-3 text-left font-semibold text-foreground">Stock</th>
                    <th className="px-6 py-3 text-left font-semibold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {products.map((product) => (
                    <tr key={product.id} className="hover:bg-muted/50">
                      <td className="px-6 py-4 text-foreground">{product.name}</td>
                      <td className="px-6 py-4 text-foreground">₹{product.price.toLocaleString("en-IN")}</td>
                      <td className="px-6 py-4 text-foreground">{product.category}</td>
                      <td className="px-6 py-4 text-foreground">{product.stock}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button className="p-2 hover:bg-muted rounded transition-colors text-foreground">
                            <Edit2 size={18} />
                          </button>
                          <button
                            onClick={() => deleteProduct(product.id)}
                            className="p-2 hover:bg-red-100 rounded transition-colors text-red-600"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Filters Tab */}
        {activeTab === "filters" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-bold text-foreground">Manage Filters</h2>
              <Link
                href="/admin/filters/new"
                className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
              >
                <Plus size={20} />
                Add New Filter
              </Link>
            </div>

            {/* Filter Groups */}
            {["Category", "Type", "Occasion"].map((filterCategory) => (
              <div key={filterCategory} className="bg-card border border-border p-6">
                <h3 className="font-serif text-lg font-bold text-foreground mb-4">{filterCategory}</h3>
                <div className="space-y-2">
                  {filters
                    .filter((f) => f.category === filterCategory)
                    .map((filter) => (
                      <div key={filter.id} className="flex items-center justify-between p-3 bg-muted/50 rounded">
                        <span className="text-foreground font-medium">{filter.name}</span>
                        <div className="flex items-center gap-2">
                          <button className="p-2 hover:bg-background rounded transition-colors text-foreground">
                            <Edit2 size={16} />
                          </button>
                          <button
                            onClick={() => deleteFilter(filter.id)}
                            className="p-2 hover:bg-red-100 rounded transition-colors text-red-600"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}
