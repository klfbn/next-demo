import { Card, CardHeader, CardBody, Divider, Button, Link } from "@nextui-org/react";
import NextLink from "next/link";

export default function RoutingDemoPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold mb-4">Next.js Routing</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          Learn how Next.js file-system routing works
        </p>
      </div>

      {/* What is File-System Routing */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">File-System Routing</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <p>
            Next.js uses a file-system based router. The structure of your
            files and folders in the `app` directory determines the routes of
            your application.
          </p>
          <p>
            No need to configure routes manually - Next.js does it automatically!
          </p>
        </CardBody>
      </Card>

      {/* Basic Routing */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">Basic Routing</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <p>
            Create a route by adding a `page.tsx` file in a folder. The folder
            name becomes the route path.
          </p>
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">File Structure:</h3>
            <pre className="text-sm overflow-x-auto">
              <code>{`app/
  page.tsx              → / (homepage)
  about/
    page.tsx            → /about
  contact/
    page.tsx            → /contact
  routing-demo/
    page.tsx            → /routing-demo`}</code>
            </pre>
          </div>
        </CardBody>
      </Card>

      {/* Dynamic Routes */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">Dynamic Routes</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <p>
            Use square brackets `[param]` to create dynamic route segments.
            These allow you to handle routes with variable values.
          </p>
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">File Structure:</h3>
            <pre className="text-sm overflow-x-auto">
              <code>{`app/
  routing-demo/
    [id]/
      page.tsx          → /routing-demo/123
                          /routing-demo/abc
                          /routing-demo/anything`}</code>
            </pre>
          </div>
          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg mt-4">
            <h4 className="font-semibold mb-2">Try these dynamic routes:</h4>
            <div className="flex flex-wrap gap-2">
              <Button
                as={NextLink}
                href="/routing-demo/123"
                color="primary"
                variant="flat"
                size="sm"
              >
                /routing-demo/123
              </Button>
              <Button
                as={NextLink}
                href="/routing-demo/abc"
                color="primary"
                variant="flat"
                size="sm"
              >
                /routing-demo/abc
              </Button>
              <Button
                as={NextLink}
                href="/routing-demo/hello-world"
                color="primary"
                variant="flat"
                size="sm"
              >
                /routing-demo/hello-world
              </Button>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Accessing Route Parameters */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">Accessing Route Parameters</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <p>
            In dynamic routes, you can access the route parameters through the
            `params` prop.
          </p>
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Example Code:</h3>
            <pre className="text-sm overflow-x-auto">
              <code>{`// app/routing-demo/[id]/page.tsx
export default function DynamicPage({ 
  params 
}: { 
  params: { id: string } 
}) {
  return (
    <div>
      <h1>Dynamic Route</h1>
      <p>ID: {params.id}</p>
    </div>
  );
}`}</code>
            </pre>
          </div>
        </CardBody>
      </Card>

      {/* Nested Routes */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">Nested Routes</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <p>
            You can nest routes by creating nested folder structures. Each level
            of nesting creates a new segment in the URL.
          </p>
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">File Structure:</h3>
            <pre className="text-sm overflow-x-auto">
              <code>{`app/
  blog/
    page.tsx            → /blog
    [slug]/
      page.tsx          → /blog/my-post
      comments/
        page.tsx        → /blog/my-post/comments`}</code>
            </pre>
          </div>
        </CardBody>
      </Card>

      {/* Route Groups */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">Route Groups</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <p>
            Use parentheses `(folder)` to create route groups. These organize
            routes without affecting the URL structure.
          </p>
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">File Structure:</h3>
            <pre className="text-sm overflow-x-auto">
              <code>{`app/
  (marketing)/
    about/
      page.tsx          → /about (not /(marketing)/about)
    contact/
      page.tsx          → /contact
  (shop)/
    products/
      page.tsx          → /products`}</code>
            </pre>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Route groups are useful for organizing routes, applying layouts, or
            grouping routes with similar purposes.
          </p>
        </CardBody>
      </Card>

      {/* Navigation */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">Navigation in Next.js</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <p>
            Use the `Link` component from `next/link` for client-side navigation.
            This provides faster page transitions without full page reloads.
          </p>
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Example Code:</h3>
            <pre className="text-sm overflow-x-auto">
              <code>{`import Link from 'next/link';

export default function Page() {
  return (
    <div>
      <Link href="/about">Go to About</Link>
      <Link href="/routing-demo/123">Dynamic Route</Link>
    </div>
  );
}`}</code>
            </pre>
          </div>
        </CardBody>
      </Card>

      {/* Special Files */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">Special Files</h2>
        </CardHeader>
        <CardBody>
          <ul className="list-disc list-inside space-y-2">
            <li>
              <strong>layout.tsx:</strong> Shared UI for a segment and its
              children
            </li>
            <li>
              <strong>page.tsx:</strong> Unique UI for a route (required for
              routes)
            </li>
            <li>
              <strong>loading.tsx:</strong> Loading UI shown while content loads
            </li>
            <li>
              <strong>error.tsx:</strong> Error UI for handling errors
            </li>
            <li>
              <strong>not-found.tsx:</strong> UI for 404 pages
            </li>
          </ul>
        </CardBody>
      </Card>

      <Divider />

      <div className="text-center space-y-4">
        <div>
          <p className="mb-4">Try navigating to a dynamic route:</p>
          <div className="flex flex-wrap justify-center gap-2">
            <Button
              as={NextLink}
              href="/routing-demo/123"
              color="primary"
            >
              Visit /routing-demo/123
            </Button>
            <Button
              as={NextLink}
              href="/routing-demo/abc"
              color="primary"
            >
              Visit /routing-demo/abc
            </Button>
          </div>
        </div>
        <div>
          <Button
            as={NextLink}
            href="/"
            color="default"
            variant="flat"
          >
            ← Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}

