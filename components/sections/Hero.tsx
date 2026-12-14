
import { Button } from "@/components/ui/button";
import { Container } from "../layout/container";

import { FileText } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export function Hero() {
  return (
    <section className="py-24">
      <Container>
        <div className="max-w-4xl">
          <p className="mb-4 text-sm text-muted-foreground">
            Information Technology Graduate
          </p>

          <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
            Building digital products with technology,
            design, and problem solving.
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            I create web applications, digital experiences,
            and technology solutions that solve real-world problems.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button>
              <a href="#projects">View Projects</a>
            </Button>

            <Button variant="outline">
              <a href="#contact">Contact Me</a>
            </Button>
          </div>

          <div className="mt-6 flex items-center gap-5">
            <a
              href="https://github.com/username"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-foreground"
              aria-label="GitHub"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="https://linkedin.com/in/username"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-foreground"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={22} />
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Resume"
            >
              <FileText size={22} />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
