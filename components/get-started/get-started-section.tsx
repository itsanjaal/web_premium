"use client"

import { motion } from "framer-motion"
import GetStartedForm from "./get-started-form"

export default function GetStartedSection() {
  return (
    <section className="py-20 bg-background min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-semibold uppercase text-sm mb-4 tracking-widest">Begin Your Journey</p>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">Get Started</h1>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Tell us about yourself and your beauty goals. We'll create a personalized experience just for you.
          </p>
        </motion.div>

        {/* Form */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <GetStartedForm />
        </motion.div>
      </div>
    </section>
  )
}
