import Image from "next/image"
import Link from "next/link"
import { ChevronRight } from "lucide-react"

export function EventsPreview() {
  const events = [
    {
      title: "Monsoon Garden Wedding",
      description: "Enchanting outdoor celebration with lush florals",
      image: "/outdoor-garden-wedding-monsoon.jpg",
    },
    {
      title: "Golden Gala Dinner",
      description: "Luxurious corporate dinner event with elegant ambiance",
      image: "/placeholder.svg?height=320&width=320",
    },
    {
      title: "Heritage Celebration",
      description: "Traditional cultural event with modern design elements",
      image: "/placeholder.svg?height=320&width=320",
    },
  ]

  return (
    <section className="dark-section py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Event Set-Up & Decor</h2>
          <p className="text-lg text-gray-300">Explore our portfolio of exquisitely designed events</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {events.map((event) => (
            <div key={event.title} className="bg-gray-800 rounded-lg overflow-hidden card-shadow hover-lift group">
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={event.image || "/placeholder.svg"}
                  alt={event.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-white mb-2">{event.title}</h3>
                <p className="text-gray-400 leading-relaxed">{event.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-4 rounded-lg font-medium transition-colors"
          >
            View All Events
            <ChevronRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  )
}
