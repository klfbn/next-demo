import { Card, CardHeader, CardBody, CardFooter, Button, Link } from "@nextui-org/react";
import NextLink from "next/link";

interface DemoCardProps {
  title: string;
  description: string;
  href: string;
  buttonText?: string;
}

export default function DemoCard({
  title,
  description,
  href,
  buttonText = "Learn More",
}: DemoCardProps) {
  return (
    <Card className="w-full">
      <CardHeader className="flex gap-3">
        <div className="flex flex-col">
          <p className="text-lg font-semibold">{title}</p>
        </div>
      </CardHeader>
      <CardBody>
        <p className="text-gray-600 dark:text-gray-400">{description}</p>
      </CardBody>
      <CardFooter>
        <Button
          as={NextLink}
          href={href}
          color="primary"
          variant="flat"
          fullWidth
        >
          {buttonText}
        </Button>
      </CardFooter>
    </Card>
  );
}

