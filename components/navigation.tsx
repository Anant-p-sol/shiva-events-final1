"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter, usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  const handleNavClick = (href: string) => {
    setIsOpen(false)

    if (href.startsWith("#")) {
      // If we're on a different page, navigate to home first
      if (pathname !== "/") {
        router.push("/")
        // Give the page time to load before scrolling to the section
        setTimeout(() => {
          const element = document.querySelector(href)
          element?.scrollIntoView({ behavior: "smooth" })
        }, 500)
      } else {
        // If already on home, just scroll
        const element = document.querySelector(href)
        element?.scrollIntoView({ behavior: "smooth" })
      }
    } else {
      // For external pages like /events
      router.push(href)
    }
  }

  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "/events", label: "Events" },
    { href: "#contact", label: "Contact" },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center gap-2">
            <div className="w-12 h-12 relative">
              <Image
                src="/shiva-events-logo-gold-teal.jpg"
                alt="Shiva Events Logo"
                width={48}
                height={48}
                className="object-contain"
              />
            </div>
            <span className="text-lg font-serif font-bold text-gray-900 hidden sm:inline">Shiva Events</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-sm font-medium text-gray-700 hover:text-yellow-600 transition-colors cursor-pointer bg-none border-none"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-gray-100">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="w-full text-left py-3 px-4 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-yellow-600 transition-colors bg-none border-none cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}
