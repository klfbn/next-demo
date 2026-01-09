import { Link } from "@nextui-org/react";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 py-6 mt-12">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Built with{" "}
          <Link
            href="https://nextjs.org"
            isExternal
            className="text-primary"
          >
            Next.js 14
          </Link>
          {" & "}
          <Link
            href="https://nextui.org"
            isExternal
            className="text-primary"
          >
            NextUI
          </Link>
          {" - "}
          Educational Project
        </p>
      </div>
    </footer>
  );
}

