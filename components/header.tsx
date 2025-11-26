"use client"

import Link from "next/link"
import { Menu, X, ShoppingCart } from "lucide-react"
import { useState } from "react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <div className="text-2xl font-serif font-bold text-primary">SHEKHAWAT</div>
            <div className="text-xs text-accent font-medium tracking-widest">SAFA HOUSE</div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/collection"
              className="text-foreground hover:text-primary transition-colors font-medium text-sm"
            >
              Collection
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary transition-colors font-medium text-sm">
              About
            </Link>
            <Link href="/services" className="text-foreground hover:text-primary transition-colors font-medium text-sm">
              Services
            </Link>
            <Link href="/gallery" className="text-foreground hover:text-primary transition-colors font-medium text-sm">
              Gallery
            </Link>
            <Link href="/contact" className="text-foreground hover:text-primary transition-colors font-medium text-sm">
              Contact
            </Link>
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/admin/login"
              className="text-xs text-muted-foreground hover:text-primary transition-colors font-medium"
            >
              Admin
            </Link>
            <button className="relative p-2 text-foreground hover:text-primary transition-colors">
              <ShoppingCart size={20} />
              <span className="absolute top-1 right-1 bg-accent text-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">
                0
              </span>
            </button>
            <button className="px-6 py-2 bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity">
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-foreground">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-6 border-t border-border">
            <div className="flex flex-col gap-4 pt-4">
              <Link href="/collection" className="text-foreground hover:text-primary transition-colors font-medium">
                Collection
              </Link>
              <Link href="/about" className="text-foreground hover:text-primary transition-colors font-medium">
                About
              </Link>
              <Link href="/services" className="text-foreground hover:text-primary transition-colors font-medium">
                Services
              </Link>
              <Link href="/gallery" className="text-foreground hover:text-primary transition-colors font-medium">
                Gallery
              </Link>
              <Link href="/contact" className="text-foreground hover:text-primary transition-colors font-medium">
                Contact
              </Link>
              <Link
                href="/admin/login"
                className="text-foreground hover:text-primary transition-colors font-medium text-xs text-muted-foreground"
              >
                Admin Login
              </Link>
              <button className="w-full px-6 py-2 bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity">
                Book Now
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
