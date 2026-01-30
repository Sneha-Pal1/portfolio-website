import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { username, password } = await request.json();

    const adminUsername = process.env.ADMIN_USERNAME;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (username === adminUsername && password === adminPassword) {
      return NextResponse.json(
        { message: "Authentication successful" },
        { status: 200 },
      );
    } else {
      return NextResponse.json(
        { message: "Invalid username or password" },
        { status: 401 },
      );
    }
  } catch (error) {
    console.error("Admin login error:", error);
    return NextResponse.json(
      { message: "Authentication failed" },
      { status: 500 },
    );
  }
}
