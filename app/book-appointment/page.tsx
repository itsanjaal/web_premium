import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import BookingSection from "@/components/booking/booking-section"

export const metadata = {
  title: "Book an Appointment | Luxe Beauty",
  description: "Schedule your beauty appointment with Luxe Beauty. Easy online booking available.",
  openGraph: {
    title: "Book an Appointment | Luxe Beauty",
    description: "Schedule your beauty appointment",
  },
}

export default function BookAppointment() {
  return (
    <main>
      <Navigation />
      <BookingSection />
      <Footer />
    </main>
  )
}
