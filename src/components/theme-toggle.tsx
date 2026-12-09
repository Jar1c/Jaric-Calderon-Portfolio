"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  // Basahin ang saved theme pagkatapos mag-hydrate (server render = light muna)
  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    setTheme(current === "dark" ? "dark" : "light");
    setMounted(true);
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // localStorage unavailable — okay lang, theme applied pa rin
    }
    setTheme(next);
  }

  // Icons switch with a subtle scale animation
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      title={theme === "dark" ? "Light mode" : "Dark mode"}
      className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-sm text-muted transition-all duration-300 hover:scale-110 hover:border-foreground hover:text-foreground active:scale-95"
    >
      <span
        key={mounted ? theme : "loading"}
        className="inline-block transition-all duration-300"
        style={{ transform: mounted ? "rotate(0deg)" : "rotate(90deg)", opacity: mounted ? 1 : 0 }}
      >
        {theme === "dark" ? "☀" : "☾"}
      </span>
    </button>
  );
}
