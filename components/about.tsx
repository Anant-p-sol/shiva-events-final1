import Image from "next/image"

export function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900">Our Story</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              With over a decade of experience in event design, Shiva Events has been transforming visions into reality.
              We believe every celebration deserves to be extraordinary.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Our passion for detail, creativity, and impeccable execution has earned us recognition as one of the
              region's premier event design studios.
            </p>
          </div>

          {/* Right Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl overflow-hidden image-shadow h-48">
              <Image
                src="/wedding-ceremony-outdoor-setup.jpg"
                alt="Wedding ceremony"
                width={192}
                height={192}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden image-shadow h-48">
              <Image
                src="/corporate-event-decoration-elegant.jpg"
                alt="Corporate event"
                width={192}
                height={192}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden image-shadow h-48">
              <Image
                src="/luxury-dinner-setup-gold-accents.jpg"
                alt="Dinner setup"
                width={192}
                height={192}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden image-shadow h-48">
              <Image
                src="/floral-arrangement-event-design.jpg"
                alt="Floral arrangement"
                width={192}
                height={192}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
