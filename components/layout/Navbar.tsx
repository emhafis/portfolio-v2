"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/layout/theme-toggle";

const navigation = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "Projects",
    href: "/projects",
  },
  {
    name: "Other Activities",
    href: "/activities",
  },
  {
    name: "Contact",
    href: "/contact",
  },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/5 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-black/80">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        {/* LOGO */}
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight"
        >
          Emhafis.
        </Link>

        {/* NAVIGATION */}
        <div className="hidden items-center gap-8 text-sm md:flex">
          {navigation.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`
                  transition-colors duration-200
                  ${
                    isActive
                      ? "font-medium text-black dark:text-white"
                      : "text-neutral-500 hover:text-black dark:hover:text-white"
                  }
                `}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* THEME TOGGLE */}
        <ThemeToggle />
      </nav>
    </header>
  );
}