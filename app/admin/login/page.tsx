"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function AdminLoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const router = useRouter()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    // Simple demo login - admin@safa.com / admin123
    if (email === "admin@safa.com" && password === "admin123") {
      localStorage.setItem("adminAuth", JSON.stringify({ email, loggedIn: true }))
      router.push("/admin/dashboard")
    } else {
      setError("Invalid credentials. Try admin@safa.com / admin123")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="max-w-md mx-auto px-4 py-32">
        <div className="bg-card border border-border p-8 space-y-6">
          <div className="text-center">
            <h1 className="font-serif text-3xl font-bold text-foreground mb-2">Admin Login</h1>
            <p className="text-muted-foreground text-sm">Manage products and filters</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded text-sm">{error}</div>
            )}

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="admin@safa.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="admin123"
              />
            </div>

            <button
              type="submit"
              className="w-full px-4 py-3 bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
            >
              Login
            </button>
          </form>

          <div className="pt-4 border-t border-border text-center text-xs text-muted-foreground">
            <p>Demo Credentials:</p>
            <p>Email: admin@safa.com</p>
            <p>Password: admin123</p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
