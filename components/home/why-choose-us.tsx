"use client"

import { motion } from "framer-motion"
import { CheckCircle2, Award, Users, Heart } from "lucide-react"

const reasons = [
  {
    icon: Award,
    title: "Expert Professionals",
    description: "[Edit Here: Information about your certified and experienced team]",
  },
  {
    icon: Heart,
    title: "Premium Quality",
    description: "[Edit Here: Highlight your high-quality products and services]",
  },
  {
    icon: Users,
    title: "Client-Focused",
    description: "[Edit Here: Your commitment to personalized customer experience]",
  },
  {
    icon: CheckCircle2,
    title: "Satisfaction Guaranteed",
    description: "[Edit Here: Your guarantee and satisfaction promise to clients]",
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-balance mb-6">
              Why <span className="text-primary">Choose Us?</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              [Edit Here: Your unique value proposition and what sets you apart from competitors]
            </p>
            <div className="space-y-4">
              {reasons.map((reason, index) => {
                const Icon = reason.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="flex-shrink-0">
                      <Icon className="w-6 h-6 text-primary mt-1" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{reason.title}</h3>
                      <p className="text-muted-foreground text-sm">{reason.description}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden h-96 md:h-[500px]">
              <img
                src="hair-color-highlights-salon.jpg"
                alt="Why choose us"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
