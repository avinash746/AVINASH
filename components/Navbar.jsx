"use client";

import { useState } from "react";
import { navLinks } from "@/lib/data";
import { useThemeSwitcher } from "@/lib/theme-context";
import Icon from "./Icon";

export default function Navbar() {
  const { theme, index, next, prev, goTo, themes } = useThemeSwitcher();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="fixed top-4 left-0 right-0 z-50 px-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
        <span className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-lg font-black text-white shadow-glow"
          style={{ background: "linear-gradient(135deg, var(--accent), var(--accent2))" }}>
          A
        </span>

        <nav className="glass-card flex-1 rounded-full px-2 py-2 shadow-xl">
          <div className="hidden items-center justify-center gap-1 xl:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-2.5 py-2 text-sm font-medium text-base-text/80 transition hover:text-white"
                style={{ transition: "color .2s" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "")}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center justify-between xl:hidden">
            <span className="px-3 text-sm font-semibold">Avinash Kumar</span>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="rounded-full px-3 py-2 text-sm"
              aria-label="Toggle menu"
            >
              {mobileOpen ? "✕" : "☰"}
            </button>
          </div>
        </nav>

        <div className="glass-card hidden items-center gap-1 rounded-full px-2 py-2 shadow-xl sm:flex">
          <button
            onClick={prev}
            aria-label="Previous theme"
            className="rounded-full p-1.5 hover:bg-white/10"
          >
            <Icon name="chevronLeft" size={16} />
          </button>
          <div className="flex items-center gap-1.5 px-1">
            {themes.map((t, i) => (
              <button
                key={t.id}
                onClick={() => goTo(i)}
                aria-label={`Switch to ${t.name} theme`}
                className="h-2 rounded-full transition-all"
                style={{
                  width: i === index ? 22 : 8,
                  background:
                    i === index
                      ? "linear-gradient(90deg, var(--accent), var(--accent2))"
                      : "rgba(255,255,255,0.25)",
                }}
              />
            ))}
          </div>
          <button
            onClick={next}
            aria-label="Next theme"
            className="rounded-full p-1.5 hover:bg-white/10"
          >
            <Icon name="chevronRight" size={16} />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="glass-card mx-auto mt-2 max-w-6xl rounded-2xl p-3 xl:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
