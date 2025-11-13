"use client"

import { motion } from "framer-motion"
import BookingForm from "./booking-form"

export default function BookingSection() {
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
          <p className="text-primary font-semibold uppercase text-sm mb-4 tracking-widest">Schedule Your Visit</p>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">Book an Appointment</h1>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Choose your preferred service and time. Our team will confirm your booking shortly.
          </p>
        </motion.div>

        {/* Booking Form */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <BookingForm />
        </motion.div>
      </div>
    </section>
  )
}
