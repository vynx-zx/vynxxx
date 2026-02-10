"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = (localStorage.getItem("theme") as Theme) || "light";
    setTheme(saved);
    document.documentElement.setAttribute("data-theme", saved);
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    if (!mounted) return;

    const next: Theme = theme === "dark" ? "light" : "dark";

    document.body.classList.add("theme-switching");

    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);

    setTimeout(() => {
      document.body.classList.remove("theme-switching");
    }, 350);
  };

  if (!mounted) return null;

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="
        h-10 w-10 rounded-full
        flex items-center justify-center
        bg-[var(--foreground)]
        text-[var(--background)]
        shadow-md
        transition-all duration-300
        hover:scale-110
        active:scale-95
      "
    >
      <span
        className="transition-transform duration-300"
        style={{
          transform: theme === "dark" ? "rotate(0deg)" : "rotate(180deg)",
        }}
      >
        {theme === "dark" ? "" : ""}
      </span>
    </button>
  );
}
