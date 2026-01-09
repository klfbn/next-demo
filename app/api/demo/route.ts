import { NextResponse } from "next/server";

// This is a Next.js API Route
// API routes are Server Components that handle HTTP requests
// They run on the server and can be accessed from client components

// GET handler
export async function GET(request: Request) {
  // You can access query parameters from the request
  const { searchParams } = new URL(request.url);
  const name = searchParams.get("name") || "World";

  // Simulate some data processing
  const data = {
    message: `Hello, ${name}!`,
    timestamp: new Date().toISOString(),
    method: "GET",
    data: {
      users: [
        { id: 1, name: "Alice", role: "Developer" },
        { id: 2, name: "Bob", role: "Designer" },
        { id: 3, name: "Charlie", role: "Manager" },
      ],
      total: 3,
    },
  };

  // Return JSON response
  return NextResponse.json(data, {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
}

// POST handler
export async function POST(request: Request) {
  try {
    // Parse the request body
    const body = await request.json();

    // Process the data (in a real app, you might save to a database)
    const response = {
      message: "Data received successfully!",
      receivedData: body,
      timestamp: new Date().toISOString(),
      method: "POST",
    };

    return NextResponse.json(response, {
      status: 201,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid JSON in request body" },
      { status: 400 }
    );
  }
}


