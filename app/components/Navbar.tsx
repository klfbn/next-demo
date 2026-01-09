"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import {
  Navbar as NextUINavbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Link as NextUILink,
  Button,
} from "@nextui-org/react";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <NextUINavbar isBordered>
      <NavbarBrand>
        <Link href="/" className="font-bold text-inherit">
          NextUI Next.js Demo
        </Link>
      </NavbarBrand>
      <NavbarContent className="hidden sm:flex gap-4" justify="center">
        <NavbarItem>
          <NextUILink as={Link} href="/" color="foreground">
            Home
          </NextUILink>
        </NavbarItem>
        <NavbarItem>
          <NextUILink as={Link} href="/component-based" color="foreground">
            Components
          </NextUILink>
        </NavbarItem>
        <NavbarItem>
          <NextUILink as={Link} href="/client-vs-server" color="foreground">
            Client vs Server
          </NextUILink>
        </NavbarItem>
        <NavbarItem>
          <NextUILink as={Link} href="/routing-demo" color="foreground">
            Routing
          </NextUILink>
        </NavbarItem>
        <NavbarItem>
          <NextUILink as={Link} href="/api-demo" color="foreground">
            API Routes
          </NextUILink>
        </NavbarItem>
        <NavbarItem>
          <NextUILink as={Link} href="/blog" color="foreground">
            Blog
          </NextUILink>
        </NavbarItem>
      </NavbarContent>
      <NavbarContent justify="end">
        <NavbarItem>
          {mounted && (
            <Button
              variant="light"
              onPress={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
            </Button>
          )}
        </NavbarItem>
      </NavbarContent>
    </NextUINavbar>
  );
}
