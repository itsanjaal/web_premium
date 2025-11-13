import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import GallerySection from "@/components/gallery/gallery-section"

export const metadata = {
  title: "Gallery | Luxe Beauty",
  description: "Browse our portfolio of stunning beauty transformations and services.",
  openGraph: {
    title: "Gallery | Luxe Beauty",
    description: "See our beautiful work",
  },
}

export default function Gallery() {
  return (
    <main>
      <Navigation />
      <GallerySection />
      <Footer />
    </main>
  )
}
