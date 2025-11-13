import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import GetStartedSection from "@/components/get-started/get-started-section"

export const metadata = {
  title: "Get Started | Luxe Beauty",
  description: "Start your beauty journey with Luxe Beauty. Fill out the form to get started.",
  openGraph: {
    title: "Get Started | Luxe Beauty",
    description: "Begin your beauty transformation",
  },
}

export default function GetStarted() {
  return (
    <main>
      <Navigation />
      <GetStartedSection />
      <Footer />
    </main>
  )
}
