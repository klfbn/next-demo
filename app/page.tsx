import { Card, CardHeader, CardBody, Divider } from "@nextui-org/react";
import DemoCard from "./components/DemoCard";
import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Hero Section */}
      <div className="text-center py-12">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Welcome to Next.js Learning Hub
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          A comprehensive guide to mastering Next.js, React, and modern web
          development fundamentals
        </p>
      </div>

      {/* What is React Section */}
      <Card className="mb-8">
        <CardHeader>
          <h2 className="text-3xl font-semibold">What is React?</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <p className="text-lg">
            React is a JavaScript library for building user interfaces,
            particularly web applications. It was developed by Facebook and is
            now maintained by Meta and the open-source community.
          </p>
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Key Features:</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>
                <strong>Component-Based:</strong> Build encapsulated components
                that manage their own state
              </li>
              <li>
                <strong>Declarative:</strong> Describe what the UI should look
                like, React handles the updates
              </li>
              <li>
                <strong>Virtual DOM:</strong> Efficient updates through a
                virtual representation of the DOM
              </li>
              <li>
                <strong>Unidirectional Data Flow:</strong> Data flows down,
                events flow up
              </li>
            </ul>
          </div>
        </CardBody>
      </Card>

      {/* What is Next.js Section */}
      <Card className="mb-8">
        <CardHeader>
          <h2 className="text-3xl font-semibold">What is Next.js?</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <p className="text-lg">
            Next.js is a React framework that provides production-ready features
            out of the box. It simplifies React development by adding powerful
            capabilities like server-side rendering, static site generation, and
            API routes.
          </p>
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Core Concepts:</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>
                <strong>File-based Routing:</strong> Create routes by adding
                files to the pages or app directory
              </li>
              <li>
                <strong>Server Components:</strong> Components that render on
                the server by default
              </li>
              <li>
                <strong>API Routes:</strong> Build backend functionality within
                your Next.js app
              </li>
              <li>
                <strong>Image Optimization:</strong> Automatic image optimization
                and lazy loading
              </li>
            </ul>
          </div>
        </CardBody>
      </Card>

      {/* Advantages Section */}
      <Card className="mb-8">
        <CardHeader>
          <h2 className="text-3xl font-semibold">
            Advantages of Next.js over Plain React
          </h2>
        </CardHeader>
        <CardBody>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">
                🚀 Performance
              </h3>
              <p>
                Server-side rendering and static generation improve initial load
                times and SEO
              </p>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
              <h3 className="font-semibold text-green-700 dark:text-green-300 mb-2">
                📁 File-based Routing
              </h3>
              <p>
                No need for React Router - routes are created automatically from
                your file structure
              </p>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
              <h3 className="font-semibold text-purple-700 dark:text-purple-300 mb-2">
                🔧 Built-in Optimizations
              </h3>
              <p>
                Automatic code splitting, image optimization, and font
                optimization
              </p>
            </div>
            <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg">
              <h3 className="font-semibold text-orange-700 dark:text-orange-300 mb-2">
                🎯 Full-Stack Capabilities
              </h3>
              <p>
                Build API routes alongside your frontend without a separate
                backend
              </p>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Server vs Client Components */}
      <Card className="mb-8">
        <CardHeader>
          <h2 className="text-3xl font-semibold">
            Server Components vs Client Components
          </h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <p className="text-lg">
            Next.js 13+ introduces a powerful distinction between Server and
            Client Components:
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="border-2 border-blue-200 dark:border-blue-800 p-4 rounded-lg">
              <h3 className="font-bold text-blue-600 dark:text-blue-400 mb-2">
                Server Components (Default)
              </h3>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Render on the server</li>
                <li>No JavaScript sent to client</li>
                <li>Can access databases and APIs directly</li>
                <li>Faster initial page load</li>
                <li>Better SEO</li>
                <li>Cannot use useState, useEffect, or event handlers</li>
              </ul>
            </div>
            <div className="border-2 border-purple-200 dark:border-purple-800 p-4 rounded-lg">
              <h3 className="font-bold text-purple-600 dark:text-purple-400 mb-2">
                Client Components ("use client")
              </h3>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Render in the browser</li>
                <li>JavaScript bundle sent to client</li>
                <li>Can use hooks (useState, useEffect)</li>
                <li>Can handle user interactions</li>
                <li>Can access browser APIs</li>
                <li>Required for interactivity</li>
              </ul>
            </div>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            <strong>Tip:</strong> Use Server Components by default, and only add
            "use client" when you need interactivity or browser APIs.
          </p>
        </CardBody>
      </Card>

      <Divider className="my-8" />

      {/* Demo Cards Grid */}
      <div>
        <h2 className="text-3xl font-semibold mb-6 text-center">
          Explore the Demos
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <DemoCard
            title="Component-Based UI"
            description="Learn how to build reusable, composable React components with props and composition patterns."
            href="/component-based"
          />
          <DemoCard
            title="Client vs Server Components"
            description="See the difference between server and client components with live examples and explanations."
            href="/client-vs-server"
          />
          <DemoCard
            title="Routing Demo"
            description="Explore Next.js file-system routing, including static and dynamic routes."
            href="/routing-demo"
          />
          <DemoCard
            title="API Routes"
            description="Learn how to create API endpoints within your Next.js application."
            href="/api-demo"
          />
        </div>
      </div>

      {/* Quick Start Code Example */}
      <Card className="mt-8">
        <CardHeader>
          <h2 className="text-2xl font-semibold">Quick Example</h2>
        </CardHeader>
        <CardBody>
          <p className="mb-4">
            Here's a simple example of a Server Component fetching data:
          </p>
          <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto">
            <code>{`// app/page.tsx (Server Component)
export default async function Page() {
  // This runs on the server!
  const data = await fetch('https://api.example.com/data');
  const json = await data.json();
  
  return <div>{json.title}</div>;
}`}</code>
          </pre>
        </CardBody>
      </Card>
    </div>
  );
}

