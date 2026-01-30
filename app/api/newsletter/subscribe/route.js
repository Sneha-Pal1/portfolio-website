import { NextResponse } from "next/server";
import clientPromise from "../../../../lib/mongodb";

export async function POST(request) {
  try {
    const { email } = await request.json();

    // Validate email
    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { message: "Please provide a valid email address" },
        { status: 400 },
      );
    }

    // Connect to MongoDB
    const client = await clientPromise;
    const db = client.db("portfolio");
    const collection = db.collection("newsletter_subscribers");

    // Check if email already exists
    const existingSubscriber = await collection.findOne({ email });
    if (existingSubscriber) {
      return NextResponse.json(
        { message: "This email is already subscribed" },
        { status: 400 },
      );
    }

    // Insert new subscriber
    await collection.insertOne({
      email,
      subscribedAt: new Date(),
      source: "website_popup",
      active: true,
    });

    return NextResponse.json(
      { message: "Successfully subscribed to newsletter!" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Newsletter subscription error:", error);
    return NextResponse.json(
      { message: "Failed to subscribe. Please try again later." },
      { status: 500 },
    );
  }
}
