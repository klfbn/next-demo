import { Card, CardHeader, CardBody, Divider, Button } from "@nextui-org/react";
import Link from "next/link";
import ServerComponentExample from "./ServerComponentExample";
import ClientComponentExample from "./ClientComponentExample";

// This is a Server Component (default in Next.js App Router)
export default function ClientVsServerPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold mb-4">
          Client Components vs Server Components
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          Understand when and why to use each type of component
        </p>
      </div>

      {/* Overview */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">Overview</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <p>
            Next.js 13+ (App Router) introduces a fundamental distinction
            between Server Components and Client Components. Understanding this
            difference is crucial for building performant applications.
          </p>
          <div className="grid md:grid-cols-2 gap-4 mt-4">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border-2 border-blue-200 dark:border-blue-800">
              <h3 className="font-bold text-blue-700 dark:text-blue-300 mb-2">
                Server Components (Default)
              </h3>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Render on the server</li>
                <li>No JavaScript bundle sent to client</li>
                <li>Can directly access databases, APIs, file system</li>
                <li>Faster initial page load</li>
                <li>Better SEO</li>
                <li>Cannot use browser APIs or hooks</li>
              </ul>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg border-2 border-purple-200 dark:border-purple-800">
              <h3 className="font-bold text-purple-700 dark:text-purple-300 mb-2">
                Client Components ("use client")
              </h3>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Render in the browser</li>
                <li>JavaScript sent to client</li>
                <li>Can use useState, useEffect, event handlers</li>
                <li>Can access browser APIs (localStorage, etc.)</li>
                <li>Required for interactivity</li>
                <li>Larger bundle size</li>
              </ul>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Server Component Example */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">Server Component Example</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <p>
            Server Components are the default in Next.js App Router. They run
            on the server and can fetch data directly without sending JavaScript
            to the client.
          </p>
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Code Example:</h3>
            <pre className="text-sm overflow-x-auto">
              <code>{`// app/page.tsx (Server Component - no "use client")
export default async function Page() {
  // This runs on the server!
  const response = await fetch('https://api.example.com/data', {
    cache: 'no-store' // or 'force-cache' for static
  });
  const data = await response.json();
  
  return (
    <div>
      <h1>{data.title}</h1>
      <p>{data.description}</p>
    </div>
  );
}`}</code>
            </pre>
          </div>
          <div className="mt-4 p-4 border-2 border-blue-200 dark:border-blue-800 rounded-lg">
            <h4 className="font-semibold mb-2">Live Server Component:</h4>
            <ServerComponentExample />
          </div>
          <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded">
            <p className="text-sm">
              <strong>Note:</strong> This component fetches data on the server.
              Check the Network tab - no JavaScript was needed for this data
              fetch!
            </p>
          </div>
        </CardBody>
      </Card>

      {/* Client Component Example */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">Client Component Example</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <p>
            Client Components are marked with the "use client" directive. They
            run in the browser and can handle user interactions.
          </p>
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Code Example:</h3>
            <pre className="text-sm overflow-x-auto">
              <code>{`// components/Counter.tsx
"use client"; // This makes it a Client Component

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}`}</code>
            </pre>
          </div>
          <div className="mt-4 p-4 border-2 border-purple-200 dark:border-purple-800 rounded-lg">
            <h4 className="font-semibold mb-2">Live Client Component:</h4>
            <ClientComponentExample />
          </div>
          <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded">
            <p className="text-sm">
              <strong>Note:</strong> This component uses useState and handles
              clicks. JavaScript is sent to the browser for this interactivity.
            </p>
          </div>
        </CardBody>
      </Card>

      {/* When to Use Each */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">When to Use Each</h2>
        </CardHeader>
        <CardBody>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-blue-600 dark:text-blue-400 mb-2">
                Use Server Components for:
              </h3>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Fetching data from databases or APIs</li>
                <li>Accessing backend resources (file system, etc.)</li>
                <li>Keeping sensitive information on the server</li>
                <li>Large dependencies that shouldn't be in the client bundle</li>
                <li>Static content that doesn't need interactivity</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-purple-600 dark:text-purple-400 mb-2">
                Use Client Components for:
              </h3>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Interactive elements (buttons, forms, etc.)</li>
                <li>State management with useState, useReducer</li>
                <li>Effects with useEffect</li>
                <li>Browser APIs (localStorage, geolocation, etc.)</li>
                <li>Event listeners (onClick, onChange, etc.)</li>
                <li>Third-party libraries that require client-side JavaScript</li>
              </ul>
            </div>
          </div>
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
              <strong>Default to Server Components:</strong> Start with Server
              Components and only add "use client" when you need interactivity
            </li>
            <li>
              <strong>Keep Client Components Small:</strong> Move interactive
              parts to Client Components, keep the rest as Server Components
            </li>
            <li>
              <strong>Composition:</strong> You can use Client Components inside
              Server Components, but not the other way around
            </li>
            <li>
              <strong>Data Fetching:</strong> Fetch data in Server Components
              and pass it as props to Client Components
            </li>
            <li>
              <strong>Bundle Size:</strong> Server Components don't add to your
              JavaScript bundle, keeping your app fast
            </li>
          </ul>
        </CardBody>
      </Card>

      {/* SSR vs CSR */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">SSR vs CSR</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <p>
            This distinction relates to Server-Side Rendering (SSR) vs
            Client-Side Rendering (CSR):
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
              <h3 className="font-semibold mb-2">SSR (Server Components)</h3>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>HTML is generated on the server</li>
                <li>Faster initial page load</li>
                <li>Better SEO (search engines see content)</li>
                <li>Works without JavaScript</li>
              </ul>
            </div>
            <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
              <h3 className="font-semibold mb-2">CSR (Client Components)</h3>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>HTML is generated in the browser</li>
                <li>Requires JavaScript to render</li>
                <li>More interactive</li>
                <li>Larger initial bundle</li>
              </ul>
            </div>
          </div>
        </CardBody>
      </Card>

      <Divider />

      <div className="text-center">
        <Link href="/">
          <Button color="primary" variant="flat">
            ← Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
}

