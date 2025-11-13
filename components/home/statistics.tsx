"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { useEffect, useState } from "react"

const stats = [
  {
    label: "[Edit Here: Happy Clients]",
    value: "5000+",
  },
  {
    label: "[Edit Here: Years Experience]",
    value: "15+",
  },
  {
    label: "[Edit Here: Services Offered]",
    value: "50+",
  },
  {
    label: "[Edit Here: Team Members]",
    value: "25+",
  },
]

function Counter({ value }: { value: string }) {
  const [count, setCount] = useState(0)
  const numValue = Number.parseInt(value)

  useEffect(() => {
    let timer: NodeJS.Timeout
    if (count < numValue) {
      timer = setTimeout(() => {
        setCount(Math.min(count + Math.ceil(numValue / 20), numValue))
      }, 50)
    }
    return () => clearTimeout(timer)
  }, [count, numValue])

  return (
    <span>
      {count}
      {value.includes("+") ? "+" : ""}
    </span>
  )
}

export default function Statistics() {
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true })

  return (
    <section ref={ref} className="py-20 px-4 bg-secondary/5">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                {inView && <Counter value={stat.value} />}
              </div>
              <p className="text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
