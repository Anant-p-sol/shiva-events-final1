import Image from "next/image"
import { Star } from "lucide-react"

export function Testimonials() {
  const testimonials = [
    {
      name: "Priya & Arjun",
      event: "Wedding Celebration",
      quote: "Shiva Events transformed our dream into reality. Every detail was perfect!",
      avatar: "/placeholder.svg?height=64&width=64",
    },
    {
      name: "Rajesh Patel",
      event: "Corporate Gala",
      quote: "Professional, creative, and absolutely flawless execution. Highly recommended!",
      avatar: "/placeholder.svg?height=64&width=64",
    },
    {
      name: "Kavya Sharma",
      event: "Birthday Celebration",
      quote: "The attention to detail and creative vision exceeded all expectations.",
      avatar: "/placeholder.svg?height=64&width=64",
    },
  ]

  return (
    <section className="py-20 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">Client Stories</h2>
          <p className="text-lg text-gray-600">Hear from those who experienced our artistry</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="bg-white p-8 rounded-lg card-shadow">
              
              <p className="text-gray-700 leading-relaxed mb-6 italic">"{testimonial.quote}"</p>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" className="text-yellow-600" />
                ))}
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden">
                  <Image
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-serif font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.event}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
