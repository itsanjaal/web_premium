import HeroSection from "@/components/home/hero-section"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import FeaturedServices from "@/components/home/featured-services"
import Statistics from "@/components/home/statistics"
import Testimonials from "@/components/home/testimonials"
import WhyChooseUs from "@/components/home/why-choose-us"
import SpecialOffers from "@/components/home/special-offers"
import ContactCTA from "@/components/home/contact-cta"

export const metadata = {
  title: "Home | Luxe Beauty - Premium Beauty Services",
  description:
    "Welcome to Luxe Beauty. Premium beauty services for hair, makeup, skincare, and treatments. Transform your look with our expert professionals.",
  openGraph: {
    title: "Home | Luxe Beauty",
    description: "Premium beauty services for hair, makeup, skincare, and treatments",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Luxe Beauty",
    description: "Premium beauty services",
  },
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <FeaturedServices />
      <Statistics />
      <WhyChooseUs />
      <Testimonials />
      <SpecialOffers />
      <ContactCTA />
      <Footer />
    </main>
  )
}
