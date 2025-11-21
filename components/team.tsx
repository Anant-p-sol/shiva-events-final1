import Image from "next/image"

export function Team() {
  const teamMembers = [
    {
      name: "Anjali Sharma",
      role: "Creative Director",
      bio: "With 15+ years of event design expertise, Anjali leads our creative vision.",
      image: "/professional-woman-event-designer.jpg",
    },
    {
      name: "Vikram Patel",
      role: "Senior Designer",
      bio: "Vikram specializes in luxury decor and brings architectural elegance to every event.",
      image: "/professional-man-event-designer.jpg",
    },
    {
      name: "Priya Gupta",
      role: "Floral Specialist",
      bio: "Priya's botanical artistry transforms spaces with stunning custom arrangements.",
      image: "/professional-woman-florist-designer.jpg",
    },
    {
      name: "Rohan Kapoor",
      role: "Event Coordinator",
      bio: "Rohan ensures flawless execution with meticulous attention to every detail.",
      image: "/professional-man-event-coordinator.jpg",
    },
  ]

  return (
    <section id="team" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">Our Team</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Meet the talented creatives who bring your vision to life with passion and expertise
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member) => (
            <div key={member.name} className="text-center group">
              {/* Image Container */}
              <div className="mb-6 overflow-hidden rounded-lg image-shadow hover-lift">
                <Image
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  width={300}
                  height={300}
                  className="w-full h-64 object-cover"
                />
              </div>

              {/* Member Info */}
              <div>
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-sm font-semibold text-amber-700 mb-3" style={{ color: "var(--color-gold)" }}>
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
