"use client"

import Image from "next/image"
import { ChevronRight } from "lucide-react"

export function Hero() {
  const handleScroll = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="home" className="hero-gradient relative py-20 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-6 md:space-y-8">
            <div className="inline-block">
              <span className="text-sm font-medium text-yellow-600 uppercase tracking-wider">Bespoke Event Design</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 leading-tight">
              Elevate Your <span className="text-yellow-600">Celebration</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-xl">
              From intimate gatherings to grand celebrations, we craft unforgettable moments with meticulous attention
              to every detail. Our expert team brings your vision to life with elegance and creativity.
            </p>
            <button
              onClick={() => handleScroll("contact")}
              className="inline-flex items-center gap-2 bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-4 rounded-lg font-medium transition-colors shadow-lg hover:shadow-xl"
            >
              Explore Services
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Right Image Collage */}
          <div className="relative h-96 md:h-[500px]">
            {/* Bottom left image */}
            <div className="absolute bottom-0 left-0 w-48 md:w-64 h-56 md:h-72 rounded-2xl overflow-hidden image-shadow z-10">
              <Image src="/elegant-wedding-table-setting-flowers.jpg" alt="Wedding table decor" fill className="object-cover" />
            </div>

            {/* Top right image */}
            <div className="absolute top-0 right-0 w-40 md:w-56 h-48 md:h-64 rounded-2xl overflow-hidden image-shadow z-20">
              <Image src="/luxury-event-centerpiece-flowers-gold.jpg" alt="Event centerpiece" fill className="object-cover" />
            </div>

            {/* Middle center image */}
            <div className="absolute top-32 right-16 md:right-24 w-44 md:w-52 h-52 md:h-60 rounded-2xl overflow-hidden image-shadow z-15 border-4 border-white">
              <Image src="/decorative-event-setup-green-teal-gold.jpg" alt="Event decoration" fill className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
