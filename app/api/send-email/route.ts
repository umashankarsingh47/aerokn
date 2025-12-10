import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    let emailContent: string
    let subject: string

    if (body.mtw !== undefined) {
      // Demo request
      const { mtw, range, payload, mode, endurance, swarm, comments } = body
      emailContent = `
        New Demo Request:

        Maximum Take-off Weight: ${mtw} kg
        Range: ${range} km
        Payload: ${payload}
        Mode: ${mode.join(', ')}
        Endurance: ${endurance} minutes
        Swarm: ${swarm} drones
        Comments: ${comments}
      `
      subject = 'New Demo Request'
    } else if (body.name !== undefined) {
      // Contact form
      const { name, email, phone, message } = body
      emailContent = `
        New Contact Inquiry:

        Name: ${name}
        Email: ${email}
        Phone: ${phone}
        Message: ${message}
      `
      subject = 'New Contact Inquiry'
    } else {
      return NextResponse.json({ success: false, error: 'Invalid request data' }, { status: 400 })
    }

    const { data, error } = await resend.emails.send({
      from: 'onboarding@resend.dev', // Replace with your verified domain
      to: 'umassingh47@gmail.com', // Replace with the recipient email
      subject,
      text: emailContent,
    })

    if (error) {
      console.error('Error sending email:', error)
      return NextResponse.json({ success: false }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error processing request:', error)
    return NextResponse.json({ success: false }, { status: 500 })
  }
}
