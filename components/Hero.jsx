"use client";

import { useEffect, useState } from "react";
import { profile, heroTechPills, socialLinks, stats } from "@/lib/data";
import { useThemeSwitcher } from "@/lib/theme-context";
import Icon from "./Icon";
import RotatingRole from "./RotatingRole";

export default function Hero() {
  const { theme } = useThemeSwitcher();
  const [copied, setCopied] = useState(false);
  const [photoError, setPhotoError] = useState(false);
  const [githubRepoCount, setGithubRepoCount] = useState(null);

  const copyEmail = () => {
    navigator.clipboard?.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  // Live project count — pulled straight from your GitHub profile's public repo count,
  // so the "Complete Projects Built" stat updates on its own as you push new repos.
  useEffect(() => {
    if (!profile.githubUsername) return;
    let cancelled = false;
    fetch(`https://api.github.com/users/${profile.githubUsername}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && typeof data?.public_repos === "number") {
          setGithubRepoCount(data.public_repos);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-16 sm:pt-36">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-fade" />

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 lg:grid-cols-2 lg:items-center">
        <div>
          <span
            className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold tracking-wide"
            style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--accent)" }} />
            {theme.badge}
          </span>

          <p className="mt-6 text-sm tracking-widest text-base-muted">I&apos;M</p>
          <h1 className="font-display text-5xl font-black leading-[1.05] sm:text-6xl">
            <span className="text-gradient">{profile.first}</span>
            <br />
            <span className="text-white">{profile.last}</span>
          </h1>

          <div
            className="mt-5 flex min-h-[2.2em] items-center border-l-4 pl-4 text-xl font-bold sm:text-2xl"
            style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
          >
            <RotatingRole />
          </div>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-base-muted">
            {profile.tagline}
          </p>

          <div className="glass-card mt-6 flex w-full max-w-sm items-center gap-2 rounded-xl px-4 py-3 sm:w-auto">
            <a
              href={`mailto:${profile.email}`}
              aria-label={`Send an email to ${profile.email}`}
              className="flex min-w-0 flex-1 items-center gap-3 text-left transition hover:brightness-110"
            >
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white"
                style={{ background: "linear-gradient(135deg, var(--accent), var(--accent2))" }}
              >
                <Icon name="mail" size={16} />
              </span>
              <span className="truncate text-sm">{profile.email}</span>
            </a>
            <button
              type="button"
              onClick={copyEmail}
              aria-label="Copy email address"
              title={copied ? "Copied!" : "Copy email"}
              className="ml-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-base-muted transition hover:bg-white/10 hover:text-white"
            >
              <Icon name={copied ? "check" : "copy"} size={15} />
            </button>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="/resume"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition hover:bg-white/5"
              style={{ borderColor: "var(--accent)" }}
            >
              📄 Resume
            </a>
            <a
              href="/cv"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition hover:bg-white/5"
              style={{ borderColor: "var(--accent2)" }}
            >
              📄 CV
            </a>
            <a
              href={profile.whatsapp ? `https://wa.me/${profile.whatsapp}` : "#contact"}
              target={profile.whatsapp ? "_blank" : undefined}
              rel={profile.whatsapp ? "noreferrer" : undefined}
              className="flex items-center gap-2 rounded-xl border border-emerald-400 px-5 py-3 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-400/10"
            >
              <Icon name="whatsapp" size={16} /> Let&apos;s Discuss
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {heroTechPills.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-base-muted"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div
            className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-glow"
            style={{
              background: "linear-gradient(160deg, var(--accent), var(--accent2))",
              boxShadow: "0 0 60px -10px var(--accent-glow)",
            }}
          >
            {!photoError && profile.photoHome ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={profile.photoHome}
                alt={profile.name}
                onError={() => setPhotoError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-[9rem] font-black text-white/90 drop-shadow-xl animate-floaty">
                  {profile.initials}
                </span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          </div>

          <div className="absolute -right-4 top-6 flex flex-col gap-2.5 sm:-right-6">
            {socialLinks.map((s) => (
              <a
                key={s.icon}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="glass-card flex h-9 w-9 items-center justify-center rounded-lg text-white/80 transition hover:text-white"
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
              >
                <Icon name={s.icon} size={15} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-4 px-4 sm:grid-cols-3">
        {stats.map((s) => {
          const displayValue = s.live === "githubRepos" && githubRepoCount != null ? `${githubRepoCount}+` : s.value;
          return (
            <div key={s.label} className="glass-card rounded-2xl px-6 py-5 text-center">
              <Icon name={s.icon} className="mx-auto mb-2" size={22} style={{ color: "var(--accent)" }} />
              <p className="font-display text-2xl font-black" style={{ color: "var(--accent)" }}>
                {displayValue}
              </p>
              <p className="mt-1 text-xs text-base-muted">{s.label}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
