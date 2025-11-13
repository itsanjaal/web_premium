"use client"

import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"
import { motion } from "framer-motion"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerSections = [
    {
      title: "Quick Links",
      links: [
        { href: "/", label: "Home" },
        { href: "/about", label: "About" },
        { href: "/services", label: "Services" },
        { href: "/contact", label: "Contact" },
      ],
    },
    {
      title: "Services",
      links: [
        { href: "/services", label: "Hair Care" },
        { href: "/services", label: "Skincare" },
        { href: "/services", label: "Makeup" },
        { href: "/services", label: "Treatments" },
      ],
    },
    {
      title: "Connect",
      links: [
        { href: "mailto:contact@luxebeauty.com", label: "Email" },
        { href: "tel:+1234567890", label: "Phone" },
        { href: "#", label: "Instagram" },
        { href: "#", label: "Facebook" },
      ],
    },
  ]

  return (
    <footer className="bg-secondary text-secondary-foreground mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h3 className="text-xl font-semibold mb-4">Your Logo Here</h3>
            <p className="text-sm opacity-75 mb-4">Premium beauty services delivering luxury and excellence.</p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>123 Beauty Street, Your City</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <span>+1 (234) 567-8900</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <span>contact@yourbeauty.com</span>
              </div>
            </div>
          </motion.div>

          {/* Footer Links */}
          {footerSections.map((section) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h4 className="font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm opacity-75 hover:opacity-100 transition-opacity">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="border-t border-secondary-foreground/20 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm opacity-75">
              &copy; {currentYear} Luxe Beauty. All rights reserved. | Customize with your business name
            </p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <Link href="#" className="text-sm opacity-75 hover:opacity-100 transition-opacity">
                Privacy Policy
              </Link>
              <Link href="#" className="text-sm opacity-75 hover:opacity-100 transition-opacity">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
