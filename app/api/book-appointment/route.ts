import nodemailer from "nodemailer"
import { type NextRequest, NextResponse } from "next/server"

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT),
  secure: process.env.EMAIL_SECURE === "true",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
})

export async function POST(request: NextRequest) {
  try {
    const { name, email, phone, service, date, time, notes } = await request.json()

    if (!name || !email || !phone || !service || !date || !time) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Format date and time
    const appointmentDate = new Date(date)
    const formattedDate = appointmentDate.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })

    // Email to business owner
    const ownerEmailContent = `
      <h2>New Appointment Booking</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Service:</strong> ${service}</p>
      <p><strong>Date:</strong> ${formattedDate}</p>
      <p><strong>Time:</strong> ${time}</p>
      ${notes ? `<p><strong>Additional Notes:</strong></p><p>${notes.replace(/\n/g, "<br>")}</p>` : ""}
      <p><em>Please confirm this appointment with the client as soon as possible.</em></p>
    `

    // Email to customer
    const customerEmailContent = `
      <h2>Appointment Booking Confirmation</h2>
      <p>Dear ${name},</p>
      <p>Thank you for booking with Luxe Beauty! We're looking forward to seeing you.</p>
      <p><strong>Appointment Details:</strong></p>
      <ul>
        <li><strong>Service:</strong> ${service}</li>
        <li><strong>Date:</strong> ${formattedDate}</li>
        <li><strong>Time:</strong> ${time}</li>
      </ul>
      <p>If you need to reschedule or have any questions, please call us at [YOUR PHONE] or reply to this email.</p>
      <p><strong>See you soon!</strong></p>
      <p>Best regards,<br>Luxe Beauty Team</p>
    `

    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: process.env.EMAIL_OWNER,
      subject: `New Appointment Booking - ${name}`,
      html: ownerEmailContent,
    })

    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: email,
      subject: `Appointment Confirmed - Luxe Beauty`,
      html: customerEmailContent,
    })

    return NextResponse.json({ message: "Appointment booked successfully" }, { status: 200 })
  } catch (error) {
    console.error("Email sending error:", error)
    return NextResponse.json({ error: "Failed to book appointment" }, { status: 500 })
  }
}
