import { NextResponse } from "next/server";
import clientPromise from "../../../../lib/mongodb";
import nodemailer from "nodemailer";

export async function POST(request) {
  try {
    const { subject, content } = await request.json();

    // Fetch all active subscribers
    const client = await clientPromise;
    const db = client.db("portfolio");
    const subscribers = await db
      .collection("newsletter_subscribers")
      .find({ active: true })
      .toArray();

    if (subscribers.length === 0) {
      return NextResponse.json(
        { message: "No active subscribers found" },
        { status: 400 },
      );
    }

    // Create nodemailer transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    // Send emails to all subscribers
    const emailPromises = subscribers.map((subscriber) =>
      transporter.sendMail({
        from: `"${process.env.EMAIL_FROM_NAME || "Newsletter"}" <${process.env.EMAIL_USER}>`,
        to: subscriber.email,
        subject: subject,
        html: `
          <!DOCTYPE html>
          <html>
            <head>
              <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                .header { background: linear-gradient(135deg, #7a57db 0%, #ca2f8c 100%); color: white; padding: 30px; border-radius: 10px 10px 0 0; text-align: center; }
                .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
                .footer { text-align: center; margin-top: 20px; font-size: 12px; color: #666; }
                .unsubscribe { color: #7a57db; text-decoration: none; }
              </style>
            </head>
            <body>
              <div class="container">
                <div class="header">
                  <h1>📧 ${subject}</h1>
                </div>
                <div class="content">
                  ${content.replace(/\n/g, "<br>")}
                </div>
                <div class="footer">
                  <p>You're receiving this because you subscribed to our newsletter.</p>
                  <p><a href="#" class="unsubscribe">Unsubscribe</a></p>
                </div>
              </div>
            </body>
          </html>
        `,
      }),
    );

    await Promise.all(emailPromises);

    return NextResponse.json(
      { message: "Newsletter sent successfully", count: subscribers.length },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error sending newsletter:", error);
    return NextResponse.json(
      { message: "Failed to send newsletter", error: error.message },
      { status: 500 },
    );
  }
}
