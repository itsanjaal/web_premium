"use client"

import { motion } from "framer-motion"

export default function TeamSection() {
  const teamMembers = [
    {
      name: "Person Name",
      role: "Lead Hair Stylist",
      image: "/professional-hair-stylist-woman.jpg",
    },
    {
      name: "Person Name",
      role: "Skincare Specialist",
      image: "/professional-skincare-specialist-woman.jpg",
    },
    {
      name: "Person Name",
      role: "Makeup Artist",
      image: "/professional-makeup-artist-woman.jpg",
    },
    {
      name: "Person Name",
      role: "Nail Technician",
      image: "/professional-nail-technician-man.jpg",
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-semibold uppercase text-sm mb-4 tracking-widest">Our Team</p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">Meet Our Experts</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            [Your tagline for experts goes here Edit Here] Our talented team of beauty professionals brings years of experience and passion to every
            service.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="overflow-hidden rounded-xl mb-4 h-64">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-xl font-semibold text-foreground">{member.name}</h3>
              <p className="text-primary font-medium">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
