"use client";

import { useState } from "react";
import { profile } from "@/lib/data";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { label: "projects", href: "#projects" },
  { label: "experience", href: "#experience" },
  { label: "skills", href: "#skills" },
  { label: "education", href: "#education" },
  { label: "certifications", href: "#certifications" },
  { label: "contact", href: "#contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-5">
        <a
          href="#top"
          className="font-mono text-sm font-medium tracking-tight transition-opacity hover:opacity-60"
        >
          {profile.initials}
          <span className="text-muted">.portfolio</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-5 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative font-mono text-xs text-muted transition-colors hover:text-foreground"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-foreground transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          {/* Mobile toggle */}
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="font-mono text-xs text-muted transition-colors hover:text-foreground md:hidden"
          >
            {open ? "close ✕" : "menu ≡"}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      <div
        className={`overflow-hidden border-t border-border bg-background transition-all duration-300 ease-in-out md:hidden ${
          open ? "max-h-72 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="px-5 py-3">
          <ul className="flex flex-col gap-3">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-mono text-sm text-muted transition-colors hover:text-foreground"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
