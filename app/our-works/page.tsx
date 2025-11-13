import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import PortfolioSection from "@/components/portfolio/portfolio-section"

export const metadata = {
  title: "Our Works | Luxe Beauty",
  description: "Showcase of our best beauty projects and transformations.",
  openGraph: {
    title: "Our Works | Luxe Beauty",
    description: "Premium beauty portfolio",
  },
}

export default function OurWorks() {
  return (
    <main>
      <Navigation />
      <PortfolioSection />
      <Footer />
    </main>
  )
}
