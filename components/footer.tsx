"use client"

import Link from "next/link"
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-16" style={{ backgroundImage: 'url("/bg3.png")', backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div>
              <h3 className="text-2xl font-serif font-bold text-accent">SHEKHAWAT</h3>
              <p className="text-sm text-accent tracking-widest">SAFA HOUSE</p>
            </div>
            <p className="text-sm leading-relaxed opacity-80">
              Preserving heritage, celebrating elegance. Every piece tells a story of tradition and excellence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="hover:text-accent transition-colors">
                  Collection
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-accent transition-colors">
                  Custom Orders
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-accent transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="hover:text-accent transition-colors">
                  Custom Designs
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-accent transition-colors">
                  Consultations
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-accent transition-colors">
                  Wedding Packages
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-accent transition-colors">
                  Bulk Orders
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-accent transition-colors">
                  Care & Maintenance
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-4">Get in Touch</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>Jaipur, Rajasthan, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <a href="tel:+919876543210" className="hover:text-accent transition-colors">
                  +91 9876543210
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <a href="mailto:info@hukumsa.com" className="hover:text-accent transition-colors">
                  info@hukumsa.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border/30 pt-8">
          {/* Social Links */}
          <div className="flex justify-center gap-6 mb-8">
            <a href="#" className="hover:text-accent transition-colors">
              <Instagram size={20} />
            </a>
            <a href="#" className="hover:text-accent transition-colors">
              <Facebook size={20} />
            </a>
            <a href="#" className="hover:text-accent transition-colors">
              <Twitter size={20} />
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center text-sm opacity-60">
            <p>© {new Date().getFullYear()} HUKUMSA. All rights reserved.</p>
            <div className="flex justify-center gap-6 mt-4 text-xs">
              <Link href="#" className="hover:text-accent transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-accent transition-colors">
                Terms of Service
              </Link>
              <Link href="#" className="hover:text-accent transition-colors">
                Shipping Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
