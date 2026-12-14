"use client";

import { useState } from "react";
import { ShimmerImage } from "@/components/ui/shimmer-image";

import { Button } from "../ui/button";
import { Container } from "../layout/container";
import { journey } from "../../data/journey";

import { FileText } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Link from "next/link";

const currentFocus = [
  "Frontend",
  "Backend (Laravel)",
  "UI Design",
  "Product Thinking",
  "Software Engineering",
  "Graphic Design",
];

export function About() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [showHint, setShowHint] = useState(true);

  const handleFlip = () => {
    setIsFlipped((prev) => !prev);
    setShowHint(false);
  };

  return (
    <section id="about" className="bg-gray-50 py-16 dark:bg-neutral-950">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[280px_1fr]">
          {/* Left Side */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-neutral-200 p-4 dark:border-neutral-800">
              <div
                className="cursor-pointer [perspective:1000px]"
                onClick={handleFlip}
              >
                <div
                  className={`
                    relative h-[320px] w-full
                    transition-transform duration-700
                    [transform-style:preserve-3d]
                    ${isFlipped ? "[transform:rotateY(180deg)]" : ""}
                  `}
                >
                  {showHint && (
                    <div
                      className="
                                  absolute bottom-4 right-4 z-30
                                  flex items-center gap-2
                                  rounded-full bg-black/50
                                  px-4 py-2
                                  text-xs font-medium text-white
                                  backdrop-blur-md
                                  shadow-lg
                                  pointer-events-none
                                  animate-[float_3s_ease-in-out_infinite]
                                "
                    >
                      Psst... Tap Here
                    </div>
                  )}

                  {/* Front */}
                  <div className="absolute inset-0 [backface-visibility:hidden]">
                    <ShimmerImage
                      src="/profile.jpg"
                      alt="Profile photo"
                    />
                  </div>

                  {/* Back */}
                  <div className="absolute inset-0 [transform:rotateY(180deg)] [backface-visibility:hidden]">
                    <ShimmerImage
                      src="/profile-cartoon.png"
                      alt="Cartoon profile"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <h3 className="text-lg font-semibold">
                  Muhammad Hafidz Arbanov
                </h3>
                <p className="mb-2 text-xs text-neutral-500 dark:text-neutral-400">
                  App Dev & Graphic/UI Design Enthusiast
                </p>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              About Me
            </p>

            <h2 className="mt-2 text-4xl font-bold">
              Learning is a big part of who I am.
            </h2>

            <p className="mt-6 max-w-2xl text-neutral-600 dark:text-neutral-400">
              I enjoy exploring technology and design, constantly
              experimenting with new tools and ideas. Whether I&apos;m
              designing or building a feature, I love the process
              of turning curiosity into something people can
              actually use.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild>
                <Link href="/projects">View Projects</Link>
              </Button>

              <Button variant="outline" asChild>
                <Link href="/contact">Contact Me</Link>
              </Button>
            </div>

            <div className="mt-6 flex items-center gap-5">
              <a
                href="https://github.com/emhafis"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-500 transition-colors hover:text-black dark:hover:text-white"
                aria-label="GitHub"
              >
                <FaGithub size={22} />
              </a>

              <a
                href="https://linkedin.com/in/emhafis"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-500 transition-colors hover:text-black dark:hover:text-white"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={22} />
              </a>

              <a
                href="/CV-Muhammad-Hafidz.pdf"
                download="CV-Muhammad-Hafidz.pdf"
                className="text-neutral-500 transition-colors hover:text-black dark:hover:text-white"
                aria-label="Download CV"
              >
                <FileText size={22} />
              </a>
            </div>

            {/* Journey Timeline */}
            <div className="mt-14">
              <h3 className="mb-8 text-xl font-semibold">
                Journey Timeline
              </h3>

              <div className="space-y-8">
                {journey.map((item, index) => (
                  <div
                    key={`${item.year}-${item.title}`}
                    className="relative pl-8"
                  >
                    <div className="absolute left-0 top-2 h-3 w-3 rounded-full bg-black dark:bg-white" />

                    {index !== journey.length - 1 && (
                      <div className="absolute left-[5px] top-5 h-[calc(100%+24px)] w-px bg-neutral-300 dark:bg-neutral-700" />
                    )}

                    <p className="text-sm text-neutral-500 dark:text-neutral-400">
                      {item.year}
                    </p>

                    <h4 className="font-medium">{item.title}</h4>

                    {item.description && (
                      <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
                        {item.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Current Focus */}
            <div className="mt-14">
              <h3 className="mb-4 text-xl font-semibold">
                Current Focus
              </h3>

              <div className="flex flex-wrap gap-2">
                {currentFocus.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-neutral-200 px-3 py-1 text-sm dark:border-neutral-800"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
