
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { CopyrightYear } from "@/components/layout/copyright-year";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Activities", href: "/activities" },
];

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/emhafis",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/emhafis",
    icon: FaLinkedin,
  },
  {
    label: "Email",
    href: "mailto:emhafis04@gmail.com",
    icon: Mail,
  },
];

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950">
      <Container>
        <div className="py-14">
          <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
            <div className="max-w-sm">
              <Link
                href="/"
                className="text-xl font-semibold tracking-tight"
              >
                Emhafis<span className="text-neutral-400">.</span>
              </Link>

              <p className="mt-4 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
                Building meaningful digital experiences through
                creativity, technology, and continuous learning.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-12 sm:gap-20">
              <div>
                <h3 className="text-sm font-semibold">Navigation</h3>
                <ul className="mt-4 space-y-3">
                  {navigation.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-sm text-neutral-500 transition-colors hover:text-black dark:hover:text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold">Connect</h3>
                <ul className="mt-4 space-y-3">
                  {socials.map((social) => {
                    const Icon = social.icon;

                    return (
                      <li key={social.label}>
                        <a
                          href={social.href}
                          target={
                            social.href.startsWith("mailto:")
                              ? undefined
                              : "_blank"
                          }
                          rel="noopener noreferrer"
                          className="group flex items-center gap-2 text-sm text-neutral-500 transition-colors hover:text-black dark:hover:text-white"
                        >
                          <Icon size={15} />
                          {social.label}
                          <ArrowUpRight
                            size={12}
                            className="opacity-0 transition-opacity group-hover:opacity-100"
                          />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-3 border-t border-neutral-200 pt-6 text-xs text-neutral-400 dark:border-neutral-800 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © <CopyrightYear /> Muhammad Hafidz Arbanov. All rights reserved.
            </p>
            <p>Designed & built with care.</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
