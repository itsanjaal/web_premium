"use client"

import { motion } from "framer-motion"
import { Scissors, Sparkles, Brush, Zap } from "lucide-react"

export default function ServicesSection() {
  const services = [
    {
      id: 1,
      title: "Service ",
      description:
        "[Edit] Professional hair styling, coloring, cutting, and treatments. Transform your look with our expert stylists.",
      icon: Scissors,
      price: "[Price Here]",
      features: ["Haircut", "Coloring", "Treatments", "Styling"],
    },
    {
      id: 2,
      title: "Service",
      description:
        "[Edit] Customized facials and skincare treatments using premium products for healthy, glowing skin.",
      icon: Sparkles,
      price: "[Price Here]",
      features: ["Facials", "Peels", "Hydration", "Anti-Aging"],
    },
    {
      id: 3,
      title: "Service",
      description: "[Edit] Professional makeup application for events, bridal, or everyday looks by certified artists.",
      icon: Brush,
      price: "[Price Here]",
      features: ["Bridal", "Party", "Events", "Tutorials"],
    },
    {
      id: 4,
      title: "service",
      description: "[Edit] Manicures, pedicures, and nail art designs using safe, high-quality products.",
      icon: Zap,
      price: "[Price Here]",
      features: ["Manicure", "Pedicure", "Nail Art", "Extensions"],
    },
    {
      id: 5,
      title: "Service",
      description: "[Edit] Smooth, hair-free skin with our professional waxing and removal services.",
      icon: Sparkles,
      price: "[Price Here]",
      features: ["Waxing", "Threading", "Laser", "Shaving"],
    },
    {
      id: 6,
      title: "Service",
      description: "[Edit] Relax and rejuvenate with our spa treatments and wellness services.",
      icon: Zap,
      price: "[Price Here]",
      features: ["Massage", "Aromatherapy", "Sauna", "Packages"],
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
          <p className="text-primary font-semibold uppercase text-sm mb-4 tracking-widest">Our Offerings</p>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">Professional Services</h1>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            [Edit Here] Comprehensive beauty solutions tailored to your needs
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon size={24} className="text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-foreground/60 mb-6">{service.description}</p>

                <div className="space-y-3 mb-6">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-sm text-foreground/70">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      {feature}
                    </div>
                  ))}
                </div>

                {/* <div className="pt-6 border-t border-border">
                  <p className="text-2xl font-bold text-primary mb-4">{service.price}</p>
                  <button className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-all">
                    Learn More
                  </button>
                </div> */}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
