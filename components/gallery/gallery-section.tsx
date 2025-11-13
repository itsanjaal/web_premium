"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { X } from "lucide-react"

export default function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const categories = ["All", "Hair", "Skincare", "Makeup", "Nails"]

  const images = [
    { id: 1, category: "hair", src: "/luxury-hair-styling-transformation.jpg" },
    { id: 2, category: "makeup", src: "/professional-makeup-artistry-bridal.jpg" },
    { id: 3, category: "skincare", src: "/facial-spa-skincare-treatment.jpg" },
    { id: 4, category: "nails", src: "/nail-art-elegant-manicure.jpg" },
    { id: 5, category: "hair", src: "/hair-color-highlights-salon.jpg" },
    { id: 6, category: "makeup", src: "/makeup-tutorial-professional.jpg" },
    { id: 7, category: "skincare", src: "/spa-treatment-wellness.jpg" },
    { id: 8, category: "nails", src: "/nail-polish-design-elegant.jpg" },
  ]

  const filteredImages =
    selectedCategory.toLowerCase() === "all"
      ? images
      : images.filter((img) => img.category === selectedCategory.toLowerCase())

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
          <p className="text-primary font-semibold uppercase text-sm mb-4 tracking-widest">Our Portfolio</p>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">Gallery</h1>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            [Edit Here] Explore our stunning collection of beauty transformations and services.
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category.toLowerCase())}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                selectedCategory.toLowerCase() === category.toLowerCase()
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-foreground hover:bg-muted/70"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              onClick={() => setSelectedImage(image.src)}
              className="group relative overflow-hidden rounded-xl h-72 cursor-pointer"
            >
              <img
                src={image.src || "/placeholder.svg"}
                alt={`Gallery image ${image.id}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <p className="text-primary-foreground text-sm font-semibold">View</p>
              </div>
            </motion.div>
          ))}
        </div>

        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative w-full max-w-4xl my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage || "/placeholder.svg"}
                alt="Full view"
                className="w-full max-h-screen object-contain rounded-xl"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-10 right-0 text-white hover:text-primary transition-colors"
              >
                <X size={32} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
