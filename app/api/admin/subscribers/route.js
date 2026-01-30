import { NextResponse } from "next/server";
import clientPromise from "../../../../lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("portfolio");
    const subscribers = await db
      .collection("newsletter_subscribers")
      .find({})
      .sort({ subscribedAt: -1 })
      .toArray();

    return NextResponse.json({ subscribers }, { status: 200 });
  } catch (error) {
    console.error("Error fetching subscribers:", error);
    return NextResponse.json(
      { message: "Failed to fetch subscribers" },
      { status: 500 },
    );
  }
}
