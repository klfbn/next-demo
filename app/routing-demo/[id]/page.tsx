import { Card, CardHeader, CardBody, Button } from "@nextui-org/react";
import Link from "next/link";

// This is a dynamic route page
// The [id] folder creates a dynamic segment
export default function DynamicRoutePage({
  params,
}: {
  params: { id: string };
}) {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold mb-4">Dynamic Route Example</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          This page demonstrates dynamic routing in Next.js
        </p>
      </div>

      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">Route Parameter</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <p>
            You accessed the dynamic route with the ID:{" "}
            <strong className="text-blue-600 dark:text-blue-400 text-xl">
              {params.id}
            </strong>
          </p>
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">How it works:</h3>
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li>
                The folder name <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">[id]</code> creates a
                dynamic route segment
              </li>
              <li>
                The <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">params</code> prop contains the
                route parameter values
              </li>
              <li>
                Any value can be used in place of <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">id</code> in the URL
              </li>
            </ul>
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">Code Example</h2>
        </CardHeader>
        <CardBody>
          <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
            <code>{`// app/routing-demo/[id]/page.tsx
export default function DynamicRoutePage({
  params,
}: {
  params: { id: string };
}) {
  return (
    <div>
      <h1>Dynamic Route</h1>
      <p>ID: {params.id}</p>
    </div>
  );
}`}</code>
          </pre>
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">Try Different Routes</h2>
        </CardHeader>
        <CardBody>
          <p className="mb-4">
            Change the URL to see different values. Try these:
          </p>
          <div className="flex flex-wrap gap-2">
            <Button
              as={Link}
              href="/routing-demo/123"
              color="primary"
              variant="flat"
              size="sm"
            >
              /routing-demo/123
            </Button>
            <Button
              as={Link}
              href="/routing-demo/abc"
              color="primary"
              variant="flat"
              size="sm"
            >
              /routing-demo/abc
            </Button>
            <Button
              as={Link}
              href="/routing-demo/product-1"
              color="primary"
              variant="flat"
              size="sm"
            >
              /routing-demo/product-1
            </Button>
            <Button
              as={Link}
              href="/routing-demo/user-42"
              color="primary"
              variant="flat"
              size="sm"
            >
              /routing-demo/user-42
            </Button>
          </div>
        </CardBody>
      </Card>

      <div className="text-center">
        <Button as={Link} href="/routing-demo" color="default" variant="flat">
          ← Back to Routing Demo
        </Button>
      </div>
    </div>
  );
}

