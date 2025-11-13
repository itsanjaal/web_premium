"use client"

import { motion } from "framer-motion"
import { ExternalLink } from "lucide-react"

export default function PortfolioSection() {
  const works = [
    {
      id: 1,
      title: "Bridal Transformation",
      category: "Makeup",
      image: "/bridal-makeup-wedding-beauty-transformation.jpg",
      description: "[Edit] Complete bridal package including hair, makeup, and styling",
    },
    {
      id: 2,
      title: "Hair Color Refresh",
      category: "Hair",
      image: "/hair-coloring-highlights-salon-transformation.jpg",
      description: "[Edit] Professional color correction and enhancement",
    },
    {
      id: 3,
      title: "Spa Experience",
      category: "Wellness",
      image: "/spa-treatment-relaxation-wellness-luxury.jpg",
      description: "[Edit] Full spa day with treatments and rejuvenation",
    },
    {
      id: 4,
      title: "Event Styling",
      category: "Styling",
      image: "/event-styling-hair-makeup-professional.jpg",
      description: "[Edit] Complete look for special events and celebrations",
    },
  ]

  return (
    <section className="py-20 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-semibold uppercase text-sm mb-4 tracking-widest">Portfolio</p>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">Our Latest Works</h1>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            [Edit Here] Explore our recent beauty transformations and projects
          </p>
        </motion.div>

        {/* Works Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {works.map((work, index) => (
            <motion.div
              key={work.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="relative overflow-hidden h-80">
                <img
                  src={work.image || "/placeholder.svg"}
                  alt={work.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <button className="inline-flex items-center gap-2 text-white font-semibold hover:gap-3 transition-all">
                    View Project <ExternalLink size={16} />
                  </button>
                </div>
              </div>
              <div className="p-6">
                <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-2">{work.category}</p>
                <h3 className="text-2xl font-bold text-foreground mb-3">{work.title}</h3>
                <p className="text-foreground/60">{work.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
