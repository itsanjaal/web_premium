"use client"

import { motion } from "framer-motion"
import { Gift, Zap } from "lucide-react"

const offers = [
  {
    badge: "Limited Time",
    title: "[Edit Here: Offer 1 Title]",
    description: "[Edit Here: First special offer description]",
    discount: "30%",
    color: "from-pink-400 to-rose-500",
  },
  {
    badge: "New Clients",
    title: "[Edit Here: Offer 2 Title]",
    description: "[Edit Here: Second special offer for new clients]",
    discount: "25%",
    color: "from-purple-400 to-pink-500",
  },
  {
    badge: "Referral",
    title: "[Edit Here: Offer 3 Title]",
    description: "[Edit Here: Referral program benefits]",
    discount: "20%",
    color: "from-amber-400 to-orange-500",
  },
]

export default function SpecialOffers() {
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
            <Gift className="w-10 h-10 text-primary inline mr-3" />
            Special <span className="text-primary">Offers</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            [Edit Here: Limited time offers and promotions for your clients]
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offers.map((offer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className={`relative rounded-2xl overflow-hidden p-8 bg-gradient-to-br ${offer.color} text-white cursor-pointer group`}
            >
              <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-2">
                <Zap className="w-4 h-4" />
                {offer.badge}
              </div>

              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-2">{offer.title}</h3>
                <p className="text-white/90 mb-6">{offer.description}</p>
                <div className="flex items-end gap-2 mb-6">
                  <span className="text-5xl font-bold">{offer.discount}</span>
                  <span className="text-xl">OFF</span>
                </div>
                {/* <button className="w-full bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg py-2 font-semibold transition-all">
                  Claim Offer
                </button> */}
              </div>

              <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-300"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
