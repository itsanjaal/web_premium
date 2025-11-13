import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ServicesSection from "@/components/services/services-section"

export const metadata = {
  title: "Services | Luxe Beauty",
  description: "Explore our comprehensive range of professional beauty services.",
  openGraph: {
    title: "Services | Luxe Beauty",
    description: "Premium beauty services",
  },
}

export default function Services() {
  return (
    <main>
      <Navigation />
      <ServicesSection />
      <Footer />
    </main>
  )
}
