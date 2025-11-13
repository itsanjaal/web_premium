"use client"

import { motion } from "framer-motion"
import { Sparkles, Scissors, Palette, Zap } from "lucide-react"

const services = [
  {
    icon: Scissors,
    title: "service 1",
    description: "[Edit Here: Hair styling services and techniques]",
    color: "from-pink-400 to-rose-500",
  },
  {
    icon: Palette,
    title: "service 2",
    description: "[Edit Here: Professional makeup services]",
    color: "from-purple-400 to-pink-500",
  },
  {
    icon: Sparkles,
    title: "service 3",
    description: "[Edit Here: Advanced skincare treatments]",
    color: "from-amber-400 to-orange-500",
  },
  {
    icon: Zap,
    title: "service 4",
    description: "[Edit Here: Advanced beauty treatments]",
    color: "from-rose-400 to-red-500",
  },
]

export default function FeaturedServices() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section className="py-20 px-4 pattern-diagonal">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-balance mb-4">
            Our <span className="text-primary">Featured Services</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            [Edit Here: Description of your service offerings and expertise]
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="group bg-card rounded-xl p-6 border border-border hover:border-primary/30 transition-all duration-300 cursor-pointer"
              >
                <div
                  className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${service.color} mb-4 group-hover:scale-110 transition-transform`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-muted-foreground text-sm">{service.description}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
