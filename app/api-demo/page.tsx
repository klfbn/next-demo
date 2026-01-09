"use client";

import { Card, CardHeader, CardBody, Divider, Button, Input } from "@nextui-org/react";
import { useState } from "react";
import Link from "next/link";

export default function ApiDemoPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState("");

  // Fetch data from API route
  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const url = name
        ? `/api/demo?name=${encodeURIComponent(name)}`
        : "/api/demo";
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }
      const json = await response.json();
      setData(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  // POST data to API route
  const postData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/demo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name || "Anonymous",
          message: "Hello from the client!",
          timestamp: new Date().toISOString(),
        }),
      });
      if (!response.ok) {
        throw new Error("Failed to post data");
      }
      const json = await response.json();
      setData(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold mb-4">API Routes in Next.js</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          Learn how to create and use API endpoints in Next.js
        </p>
      </div>

      {/* What are API Routes */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">What are API Routes?</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <p>
            API Routes allow you to create RESTful endpoints as part of your
            Next.js application. They are server-side only and don't increase
            your client bundle size.
          </p>
          <p>
            API routes are perfect for handling form submissions, database
            operations, authentication, and any backend functionality you need.
          </p>
        </CardBody>
      </Card>

      {/* How API Routes Work */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">How API Routes Work</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <p>
            API routes are created by adding a `route.ts` (or `route.js`) file
            in the `app/api` directory. The file exports functions named after
            HTTP methods (GET, POST, PUT, DELETE, etc.).
          </p>
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">File Structure:</h3>
            <pre className="text-sm overflow-x-auto">
              <code>{`app/
  api/
    demo/
      route.ts          → /api/demo`}</code>
            </pre>
          </div>
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Example Code:</h3>
            <pre className="text-sm overflow-x-auto">
              <code>{`// app/api/demo/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ message: 'Hello from API!' });
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({ received: body });
}`}</code>
            </pre>
          </div>
        </CardBody>
      </Card>

      {/* Live Demo - GET Request */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">Live Demo: GET Request</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <p>
            Click the button below to fetch data from the API route. You can
            optionally provide a name parameter.
          </p>
          <div className="flex gap-2">
            <Input
              type="text"
              placeholder="Enter your name (optional)"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="flex-1"
            />
            <Button
              color="primary"
              onPress={fetchData}
              isLoading={loading}
            >
              Fetch Data (GET)
            </Button>
          </div>
          {error && (
            <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <p className="text-red-600 dark:text-red-400">Error: {error}</p>
            </div>
          )}
          {data && (
            <div className="mt-4">
              <h3 className="font-semibold mb-2">Response:</h3>
              <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
                {JSON.stringify(data, null, 2)}
              </pre>
            </div>
          )}
        </CardBody>
      </Card>

      {/* Live Demo - POST Request */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">Live Demo: POST Request</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <p>
            Click the button below to send data to the API route using a POST
            request.
          </p>
          <Button
            color="secondary"
            onPress={postData}
            isLoading={loading}
          >
            Send Data (POST)
          </Button>
          {data && data.method === "POST" && (
            <div className="mt-4">
              <h3 className="font-semibold mb-2">Response:</h3>
              <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
                {JSON.stringify(data, null, 2)}
              </pre>
            </div>
          )}
        </CardBody>
      </Card>

      {/* Use Cases */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">Common Use Cases</h2>
        </CardHeader>
        <CardBody>
          <ul className="list-disc list-inside space-y-2">
            <li>
              <strong>Form Submissions:</strong> Handle form data and process it
              on the server
            </li>
            <li>
              <strong>Database Operations:</strong> Create, read, update, and
              delete data
            </li>
            <li>
              <strong>Authentication:</strong> Handle login, logout, and session
              management
            </li>
            <li>
              <strong>External API Integration:</strong> Proxy requests to
              external APIs
            </li>
            <li>
              <strong>File Uploads:</strong> Handle file uploads and processing
            </li>
            <li>
              <strong>Webhooks:</strong> Receive and process webhook calls from
              external services
            </li>
          </ul>
        </CardBody>
      </Card>

      {/* Best Practices */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">Best Practices</h2>
        </CardHeader>
        <CardBody>
          <ul className="list-disc list-inside space-y-2">
            <li>
              <strong>Error Handling:</strong> Always handle errors and return
              appropriate status codes
            </li>
            <li>
              <strong>Validation:</strong> Validate input data before processing
            </li>
            <li>
              <strong>Security:</strong> Never expose sensitive information or
              API keys
            </li>
            <li>
              <strong>Type Safety:</strong> Use TypeScript for type safety in
              API routes
            </li>
            <li>
              <strong>Status Codes:</strong> Return appropriate HTTP status
              codes (200, 201, 400, 404, 500, etc.)
            </li>
            <li>
              <strong>Async Operations:</strong> Use async/await for database
              operations and external API calls
            </li>
          </ul>
        </CardBody>
      </Card>

      {/* Calling from Client Components */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">
            Calling API Routes from Client Components
          </h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <p>
            You can call API routes from Client Components using the standard
            `fetch` API or any HTTP client library.
          </p>
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
            <pre className="text-sm overflow-x-auto">
              <code>{`"use client";

import { useState } from 'react';

export default function MyComponent() {
  const [data, setData] = useState(null);
  
  const fetchData = async () => {
    const response = await fetch('/api/demo');
    const json = await response.json();
    setData(json);
  };
  
  return (
    <div>
      <button onClick={fetchData}>Fetch Data</button>
      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </div>
  );
}`}</code>
            </pre>
          </div>
        </CardBody>
      </Card>

      <Divider />

      <div className="text-center">
        <Button as={Link} href="/" color="default" variant="flat">
          ← Back to Home
        </Button>
      </div>
    </div>
  );
}

