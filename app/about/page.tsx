import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import AboutSection from "@/components/about/about-section"
import TeamSection from "@/components/about/team-section"

export const metadata = {
  title: "About Us | Luxe Beauty",
  description: "Learn about our beauty salon, our mission, and our expert team of professionals.",
  openGraph: {
    title: "About Us | Luxe Beauty",
    description: "Premium beauty salon with expert professionals",
  },
}

export default function About() {
  return (
    <main>
      <Navigation />
      <AboutSection />
      <TeamSection />
      <Footer />
    </main>
  )
}
