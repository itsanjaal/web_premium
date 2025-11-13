"use client"

import { motion } from "framer-motion"
import { CheckCircle } from "lucide-react"

export default function AboutSection() {
  const values = ["Your value", "Your value","Your value","Your value","Your value",]

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-primary font-semibold uppercase text-sm mb-4 tracking-widest">About Us</p>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Your Story, Our Expertise
            </h2>
            <p className="text-lg text-foreground/70 mb-6">
              [Edit Here Your company about us description  ] Welcome to our beauty haven. We&apos;ve been transforming beauty dreams into reality for over
              8 years. Our team of certified professionals is dedicated to providing you with exceptional beauty
              services in a luxurious and welcoming environment.
            </p>
            <p className="text-lg text-foreground/70 mb-8">
              [Edit Here] From hair styling to skincare treatments, makeup artistry to wellness services, we offer
              comprehensive beauty solutions tailored to your unique needs and preferences.
            </p>

            <div className="space-y-3">
              {values.map((value) => (
                <div key={value} className="flex items-center gap-3">
                  <CheckCircle size={20} className="text-primary" />
                  <span className="text-foreground">{value}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <img
              src="/beauty-salon-interior-luxury-spa-professional-team.jpg"
              alt="Our beautiful salon interior"
              className="rounded-2xl shadow-2xl w-full"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
