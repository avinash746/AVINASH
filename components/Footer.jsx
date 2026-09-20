"use client";

import { profile, navLinks, socialLinks, contactInfo } from "@/lib/data";
import Icon from "./Icon";
import { useThemeSwitcher } from "@/lib/theme-context";

export default function Footer() {
  const { next } = useThemeSwitcher();

  return (
    <footer className="mt-10 border-t border-white/5">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h4 className="flex items-center gap-2 font-display text-lg font-bold">
            <span className="h-4 w-1 rounded-full" style={{ background: "var(--accent)" }} />
            About Me
          </h4>
          <p className="mt-4 text-sm leading-relaxed text-base-muted">{profile.aboutShort}</p>
          <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Open to opportunities
          </span>
        </div>

        <div>
          <h4 className="flex items-center gap-2 font-display text-lg font-bold">
            <span className="h-4 w-1 rounded-full" style={{ background: "var(--accent)" }} />
            Quick Links
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-base-muted">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="flex items-center gap-2 font-display text-lg font-bold">
            <span className="h-4 w-1 rounded-full" style={{ background: "var(--accent)" }} />
            Connect Me On
          </h4>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {socialLinks.map((s) => (
              <a
                key={s.icon}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/80 transition hover:border-[var(--accent)] hover:text-white"
              >
                <Icon name={s.icon} size={16} />
              </a>
            ))}
          </div>
          <p className="mt-4 text-sm text-base-muted">Let&apos;s build something great together. Reach out on any platform.</p>
        </div>

        <div>
          <h4 className="flex items-center gap-2 font-display text-lg font-bold">
            <span className="h-4 w-1 rounded-full" style={{ background: "var(--accent)" }} />
            Contact Me
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-base-muted">
            <li className="flex items-center gap-2.5">
              <Icon name="mapPin" size={15} style={{ color: "var(--accent)" }} /> {contactInfo.location}
            </li>
            <li>
              <a
                href={`mailto:${contactInfo.email}`}
                aria-label="Send an email"
                className="flex items-center gap-2.5 transition hover:text-white"
              >
                <Icon name="mail" size={15} style={{ color: "var(--accent)" }} /> {contactInfo.email}
              </a>
            </li>
            <li>
              {profile.whatsapp ? (
                <a
                  href={`https://wa.me/${profile.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Chat on WhatsApp"
                  className="flex items-center gap-2.5 transition hover:text-white"
                >
                  <Icon name="whatsapp" size={15} className="text-emerald-400" /> {contactInfo.phone}
                </a>
              ) : (
                <span className="flex items-center gap-2.5">
                  <Icon name="whatsapp" size={15} className="text-emerald-400" /> {contactInfo.phone}
                </span>
              )}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5 py-6 text-center text-sm text-base-muted">
        © {new Date().getFullYear()} <span className="font-bold text-white">{profile.name}</span>. All rights
        reserved.
      </div>

      <button
        onClick={() => document.getElementById("home")?.scrollIntoView({ behavior: "smooth" })}
        onDoubleClick={next}
        aria-label="Back to top"
        className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full text-white shadow-glow transition hover:brightness-110"
        style={{ background: "linear-gradient(135deg, var(--accent), var(--accent2))" }}
      >
        <Icon name="chevronUp" size={20} />
      </button>
    </footer>
  );
}
