"use client"

import { motion } from "framer-motion"
import ContactForm from "./contact-form"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export default function ContactSection() {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Us",
      content: "123 Beauty Street, Your City, State 12345",
    },
    {
      icon: Phone,
      title: "Call Us",
      content: "+1 (234) 567-8900",
    },
    {
      icon: Mail,
      title: "Email Us",
      content: "contact@yourbeauty.com",
    },
    {
      icon: Clock,
      title: "Hours",
      content: "Mon-Fri: 10AM - 8PM, Sat-Sun: 11AM - 6PM",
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
          <p className="text-primary font-semibold uppercase text-sm mb-4 tracking-widest">Get in Touch</p>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">Contact Us</h1>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Info */}
          {contactInfo.map((info, index) => {
            const Icon = info.icon
            return (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card border border-border rounded-xl p-8 text-center"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Icon size={24} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{info.title}</h3>
                <p className="text-foreground/70">{info.content}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto"
        >
          <ContactForm />
        </motion.div>
      </div>
    </section>
  )
}
