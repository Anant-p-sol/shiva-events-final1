import Image from "next/image"

export function Services() {
  const services = [
    {
      title: "Wedding Design",
      description: "Bespoke wedding planning with elegant designs that reflect your unique love story.",
      image: "/wedding-design-flowers-ceremony.jpg",
    },
    {
      title: "Corporate Events",
      description: "Professional event management for conferences, galas, and corporate celebrations.",
      image: "/corporate-event-setup-professional.jpg",
    },
    {
      title: "Tablescapes & Decor",
      description: "Stunning table settings and decorative elements that elevate your venue.",
      image: "/luxe-table-setting-gold-decor.jpg",
    },
    {
      title: "Floral Design",
      description: "Custom floral arrangements that bring natural beauty and elegance to your event.",
      image: "/luxury-floral-arrangement-wedding.jpg",
    },
    {
      title: "Lighting & Effects",
      description: "Ambient lighting solutions that create the perfect atmosphere for your celebration.",
      image: "/event-lighting-elegant-ambiance.jpg",
    },
    {
      title: "Full-Service Planning",
      description: "End-to-end event management from concept through execution with meticulous attention.",
      image: "/event-planning-coordination-luxury.jpg",
    },
  ]

  return (
    <section id="services" className="py-20 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive event solutions tailored to your needs and vision
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.title} className="bg-white rounded-lg overflow-hidden card-shadow hover-lift">
              <div className="relative h-48 overflow-hidden">
                <Image src={service.image || "/placeholder.svg"} alt={service.title} fill className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-700 leading-relaxed">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
