import nodemailer from "nodemailer"
import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { email, message } = await request.json()

    // Validate required fields
    if (!email || !message) {
      return NextResponse.json(
        { message: "Email and message are required" },
        { status: 400 }
      )
    }

    // Trim and validate
    const trimmedEmail = String(email).trim().toLowerCase()
    const trimmedMessage = String(message).trim()

    // Stricter email validation - RFC 5322 simplified
    const emailRegex = /^[a-zA-Z0-9._%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    if (!emailRegex.test(trimmedEmail)) {
      return NextResponse.json(
        { message: "Please enter a valid email address" },
        { status: 400 }
      )
    }

    // Check for common invalid patterns
    if (
      trimmedEmail.includes("..") ||
      trimmedEmail.startsWith(".") ||
      trimmedEmail.endsWith(".") ||
      trimmedEmail.startsWith("@") ||
      trimmedEmail.endsWith("@")
    ) {
      return NextResponse.json(
        { message: "Invalid email address format" },
        { status: 400 }
      )
    }

    // Validate message length
    if (trimmedMessage.length < 10) {
      return NextResponse.json(
        { message: "Message must be at least 10 characters long" },
        { status: 400 }
      )
    }

    if (trimmedMessage.length > 5000) {
      return NextResponse.json(
        { message: "Message must not exceed 5000 characters" },
        { status: 400 }
      )
    }

    // Configure nodemailer transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    })

    // Debug: Check if env vars are set
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) {
      console.error("[v0] Missing email environment variables")
      return NextResponse.json(
        { message: "Email service is not configured. Please contact administrator." },
        { status: 500 }
      )
    }

    // Email to hitansh309@gmail.com
    const hitanshMailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.RECIPIENT_EMAIL,
      subject: `New Contact Form Submission from ${trimmedEmail}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>From:</strong> ${trimmedEmail}</p>
        <p><strong>Message:</strong></p>
        <p>${trimmedMessage.replace(/\n/g, "<br>")}</p>
      `,
    }

    // Email to neurovectorteam@gmail.com
    const teamMailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.TEAM_EMAIL,
      subject: `New Contact Form Submission from ${trimmedEmail}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>From:</strong> ${trimmedEmail}</p>
        <p><strong>Message:</strong></p>
        <p>${trimmedMessage.replace(/\n/g, "<br>")}</p>
      `,
    }

    // Confirmation email to user from neurovectorteam
    const userMailOptions = {
      from: process.env.EMAIL_USER,
      to: trimmedEmail,
      subject: "We Received Your Message - VITA SENSE",
      html: `
        <h2>Thank You for Contacting Us!</h2>
        <p>Hi,</p>
        <p>We have received your message regarding VITA SENSE Patient Health Monitoring Booth.</p>
        <p>Our team will review your inquiry and get back to you as soon as possible.</p>
        <p><strong>Your Message:</strong></p>
        <p>${trimmedMessage.replace(/\n/g, "<br>")}</p>
        <br>
        <p>Best regards,<br>VITA SENSE Team</p>
      `,
    }

    // Send emails to both recipients and confirmation to sender
    await transporter.sendMail(hitanshMailOptions)
    await transporter.sendMail(teamMailOptions)
    await transporter.sendMail(userMailOptions)

    console.log("[v0] Emails sent successfully - hitansh309, neurovectorteam, and sender confirmation")

    return NextResponse.json(
      { message: "Email sent successfully" },
      { status: 200 }
    )
  } catch (error) {
    console.error("[v0] Contact form error:", error)
    return NextResponse.json(
      { message: "Failed to send email. Please try again later." },
      { status: 500 }
    )
  }
}
