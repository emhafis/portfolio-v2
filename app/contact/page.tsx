"use client";

import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/container";

import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

const EMAIL = "emhafis04@gmail.com";

const socialLinks = [
  {
    name: "GitHub",
    username: "emhafis",
    href: "https://github.com/emhafis",
    icon: FaGithub,
  },
  {
    name: "LinkedIn",
    username: "emhafis",
    href: "https://linkedin.com/in/emhafis",
    icon: FaLinkedin,
  },
  {
    name: "Instagram",
    username: "@apitarbanov",
    href: "https://www.instagram.com/apitarbanov/",
    icon: FaInstagram,
  },
];

export default function ContactPage() {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">(
    "idle",
  );
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }

    timeoutRef.current = setTimeout(() => {
      setCopyStatus("idle");
    }, 2000);
  };

  return (
    <>
      <Navbar />

      <main>
        <section className="py-24">
          <Container>
            <div className="max-w-2xl">
              {/* HEADER */}
              <p className="mb-3 text-sm font-medium uppercase tracking-widest text-neutral-500">
                Get in Touch
              </p>

              <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
                Let&apos;s Connect.
              </h1>

              <p className="mt-5 text-base leading-relaxed text-neutral-500 md:text-lg">
                I&apos;m always open to discussing new projects,
                collaborations, opportunities, or simply having an interesting
                conversation.
              </p>

              {/* EMAIL */}
              <div className="mt-14">
                <h2 className="mb-4 text-sm font-semibold">Email</h2>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="group inline-flex items-center gap-3 text-lg font-medium transition-colors hover:text-neutral-500"
                  >
                    <Mail size={20} />
                    {EMAIL}
                    <ArrowUpRight
                      size={18}
                      className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={
                      copyStatus === "copied"
                        ? "Email copied"
                        : "Copy email address"
                    }
                    className="inline-flex items-center gap-1.5 rounded-md border border-neutral-200 px-2.5 py-1.5 text-xs text-neutral-500 transition-colors hover:border-neutral-400 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:border-neutral-800 dark:hover:border-neutral-600"
                  >
                    {copyStatus === "copied" ? (
                      <Check size={14} className="text-green-600" />
                    ) : (
                      <Copy size={14} />
                    )}
                    <span>
                      {copyStatus === "copied"
                        ? "Copied!"
                        : copyStatus === "error"
                          ? "Failed to copy"
                          : "Copy"}
                    </span>
                  </button>
                </div>
              </div>

              {/* SOCIAL LINKS */}
              <div className="mt-12">
                <h2 className="mb-5 text-sm font-semibold">
                  Find me elsewhere
                </h2>

                <div className="space-y-4">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;

                    return (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex max-w-sm items-center justify-between border-b border-neutral-200 pb-4 transition-colors hover:border-neutral-400 dark:border-neutral-800 dark:hover:border-neutral-600"
                      >
                        <div className="flex items-center gap-3">
                          <Icon
                            size={19}
                            className="text-neutral-500 transition-colors group-hover:text-foreground"
                          />

                          <div>
                            <p className="text-sm font-medium">
                              {social.name}
                            </p>

                            <p className="mt-0.5 text-xs text-neutral-500">
                              {social.username}
                            </p>
                          </div>
                        </div>

                        <ArrowUpRight
                          size={17}
                          className="text-neutral-400 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                        />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </>
  );
}
