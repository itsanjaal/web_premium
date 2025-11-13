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
    const { firstName, lastName, email, phone, serviceInterest, experience, goal, budget } = await request.json()

    if (!firstName || !lastName || !email || !serviceInterest || !goal) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Email to business owner
    const ownerEmailContent = `
      <h2>New Get Started Form Submission</h2>
      <p><strong>Name:</strong> ${firstName} ${lastName}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Service Interest:</strong> ${serviceInterest}</p>
      <p><strong>Experience Level:</strong> ${experience}</p>
      <p><strong>Budget Range:</strong> ${budget}</p>
      <p><strong>Goals:</strong></p>
      <p>${goal.replace(/\n/g, "<br>")}</p>
    `

    // Email to customer
    const customerEmailContent = `
      <h2>Welcome to Luxe Beauty!</h2>
      <p>Dear ${firstName},</p>
      <p>Thank you for starting your beauty journey with us! We're excited to help you achieve your goals.</p>
      <p>Our team will review your preferences and reach out to you within 24 hours with personalized recommendations.</p>
      <p><strong>Your Details:</strong></p>
      <ul>
        <li>Service Interest: ${serviceInterest}</li>
        <li>Experience: ${experience}</li>
        <li>Budget: ${budget}</li>
      </ul>
      <p>In the meantime, feel free to browse our services or call us if you have any questions.</p>
      <p>Best regards,<br>Luxe Beauty Team</p>
    `

    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: process.env.EMAIL_OWNER,
      subject: `New Get Started Submission - ${firstName} ${lastName}`,
      html: ownerEmailContent,
    })

    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: email,
      subject: "Welcome to Luxe Beauty!",
      html: customerEmailContent,
    })

    return NextResponse.json({ message: "Form submitted successfully" }, { status: 200 })
  } catch (error) {
    console.error("Email sending error:", error)
    return NextResponse.json({ error: "Failed to submit form" }, { status: 500 })
  }
}
