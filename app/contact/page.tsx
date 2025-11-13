import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ContactSection from "@/components/contact/contact-section"

export const metadata = {
  title: "Contact Us | Luxe Beauty",
  description: "Get in touch with Luxe Beauty. We would love to hear from you.",
  openGraph: {
    title: "Contact Us | Luxe Beauty",
    description: "Contact our beauty salon",
  },
}

export default function Contact() {
  return (
    <main>
      <Navigation />
      <ContactSection />
      <Footer />
    </main>
  )
}
