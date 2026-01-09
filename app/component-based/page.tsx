import { Card, CardHeader, CardBody, Divider, Code } from "@nextui-org/react";
import DemoCard from "../components/DemoCard";
import Link from "next/link";

// Example: Simple Component
function WelcomeMessage({ name }: { name: string }) {
  return <p className="text-lg">Hello, {name}! Welcome to React.</p>;
}

// Example: Component with Props
function UserCard({ name, email, role }: { name: string; email: string; role: string }) {
  return (
    <div className="border-2 border-gray-300 dark:border-gray-700 p-4 rounded-lg">
      <h3 className="font-bold">{name}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">{email}</p>
      <span className="inline-block mt-2 px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded text-xs">
        {role}
      </span>
    </div>
  );
}

// Example: Composition Pattern
function CardContainer({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
      {children}
    </div>
  );
}

function CardTitle({ title }: { title: string }) {
  return <h2 className="text-xl font-bold mb-2">{title}</h2>;
}

function CardContent({ content }: { content: string }) {
  return <p className="text-gray-700 dark:text-gray-300">{content}</p>;
}

export default function ComponentBasedPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold mb-4">Component-Based UI Development</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          Learn how to build reusable, composable React components
        </p>
      </div>

      {/* What are Components */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">What are Components?</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <p>
            Components are the building blocks of React applications. They are
            reusable pieces of code that return JSX (JavaScript XML) to describe
            what should appear on the screen.
          </p>
          <p>
            Think of components like LEGO blocks - you can combine them to build
            complex UIs from simple, reusable pieces.
          </p>
        </CardBody>
      </Card>

      {/* File-Based Components */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">File-Based Components</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <p>
            In React and Next.js, each component typically lives in its own file.
            This makes your codebase organized and maintainable.
          </p>
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Example Structure:</h3>
            <pre className="text-sm overflow-x-auto">
              <code>{`components/
  Button.tsx
  Card.tsx
  Navbar.tsx
  Footer.tsx`}</code>
            </pre>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Each file exports a component that can be imported and used anywhere
            in your app.
          </p>
        </CardBody>
      </Card>

      {/* Props */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">Props (Properties)</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <p>
            Props allow you to pass data from a parent component to a child
            component. They make components flexible and reusable.
          </p>
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg space-y-4">
            <h3 className="font-semibold mb-2">Example: Simple Component with Props</h3>
            <pre className="text-sm overflow-x-auto">
              <code>{`function WelcomeMessage({ name }: { name: string }) {
  return <p>Hello, {name}!</p>;
}

// Usage:
<WelcomeMessage name="Alice" />
<WelcomeMessage name="Bob" />`}</code>
            </pre>
          </div>
          <div className="mt-4 p-4 border-2 border-blue-200 dark:border-blue-800 rounded-lg">
            <h4 className="font-semibold mb-2">Live Example:</h4>
            <WelcomeMessage name="Alice" />
            <WelcomeMessage name="Bob" />
          </div>
        </CardBody>
      </Card>

      {/* Multiple Props */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">Multiple Props</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <p>
            Components can accept multiple props, allowing you to customize
            different aspects of the component.
          </p>
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
            <pre className="text-sm overflow-x-auto">
              <code>{`function UserCard({ name, email, role }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>{email}</p>
      <span>{role}</span>
    </div>
  );
}

// Usage:
<UserCard 
  name="John Doe" 
  email="john@example.com" 
  role="Developer" 
/>`}</code>
            </pre>
          </div>
          <div className="mt-4 p-4 border-2 border-blue-200 dark:border-blue-800 rounded-lg">
            <h4 className="font-semibold mb-2">Live Example:</h4>
            <div className="space-y-2">
              <UserCard
                name="John Doe"
                email="john@example.com"
                role="Developer"
              />
              <UserCard
                name="Jane Smith"
                email="jane@example.com"
                role="Designer"
              />
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Composition */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">Composition Pattern</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <p>
            Composition is a powerful pattern where you build complex components
            by combining simpler ones. React's `children` prop is key to this.
          </p>
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
            <pre className="text-sm overflow-x-auto">
              <code>{`function CardContainer({ children }) {
  return <div className="card">{children}</div>;
}

function CardTitle({ title }) {
  return <h2>{title}</h2>;
}

// Usage - Compose them together:
<CardContainer>
  <CardTitle title="My Card" />
  <CardContent content="Some content" />
</CardContainer>`}</code>
            </pre>
          </div>
          <div className="mt-4 p-4 border-2 border-blue-200 dark:border-blue-800 rounded-lg">
            <h4 className="font-semibold mb-2">Live Example:</h4>
            <CardContainer>
              <CardTitle title="Composition Example" />
              <CardContent content="This card is built using composition - multiple smaller components working together!" />
            </CardContainer>
          </div>
        </CardBody>
      </Card>

      {/* Reusable UI */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-semibold">Reusable UI Components</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <p>
            The DemoCard component used throughout this site is a perfect
            example of reusability. It accepts props and can be used anywhere
            with different content.
          </p>
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
            <pre className="text-sm overflow-x-auto">
              <code>{`// DemoCard.tsx
export default function DemoCard({ 
  title, 
  description, 
  href 
}: DemoCardProps) {
  return (
    <Card>
      <CardHeader>{title}</CardHeader>
      <CardBody>{description}</CardBody>
      <CardFooter>
        <Button href={href}>Learn More</Button>
      </CardFooter>
    </Card>
  );
}

// Use it multiple times with different props:
<DemoCard 
  title="Feature 1" 
  description="..." 
  href="/feature1" 
/>
<DemoCard 
  title="Feature 2" 
  description="..." 
  href="/feature2" 
/>`}</code>
            </pre>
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
              <strong>Single Responsibility:</strong> Each component should do
              one thing well
            </li>
            <li>
              <strong>Props for Customization:</strong> Use props to make
              components flexible
            </li>
            <li>
              <strong>Composition over Configuration:</strong> Build complex UIs
              by combining simple components
            </li>
            <li>
              <strong>Keep Components Small:</strong> Smaller components are
              easier to understand, test, and reuse
            </li>
            <li>
              <strong>Name Components Clearly:</strong> Use descriptive names
              that explain what the component does
            </li>
          </ul>
        </CardBody>
      </Card>

      <Divider />

      <div className="text-center">
        <Link href="/">
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            ← Back to Home
          </button>
        </Link>
      </div>
    </div>
  );
}

