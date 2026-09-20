"use client";

import { useState } from "react";
import { projectCategories, projects } from "@/lib/data";
import Icon from "./Icon";

function ProjectCard({ p }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="glass-card group overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:shadow-glow">
      <div className={`relative flex h-44 items-center justify-center bg-gradient-to-br ${p.gradient}`}>
        {!imgError && p.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={p.image}
            alt={p.title}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="font-display text-4xl font-black text-white/90">
            {(() => {
              const words = p.title.split(" ").filter(Boolean);
              return words.length > 1
                ? words.map((w) => w[0]).join("").slice(0, 3)
                : p.title.slice(0, 3).toUpperCase();
            })()}
          </span>
        )}
        <span className="absolute right-3 top-3 rounded-full bg-black/30 px-2.5 py-1 text-[10px] font-bold tracking-wide text-white backdrop-blur">
          {p.tag}
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-display text-lg font-bold">{p.title}</h3>
        {p.subtitle && <p className="text-xs font-semibold text-base-muted/80">{p.subtitle}</p>}
        <p className="mt-1.5 text-sm text-base-muted">{p.description}</p>

        {p.tech?.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {p.tech.map((t) => (
              <span
                key={t}
                className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[11px] font-medium text-base-muted"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        {(p.github || p.live) && (
          <div className="mt-4 flex flex-wrap gap-2.5">
            {p.github && (
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold transition hover:border-[var(--accent)] hover:text-white"
              >
                <Icon name="githubLucide" size={14} /> Code
              </a>
            )}
            {p.live && (
              <a
                href={p.live}
                target="_blank"
                rel="noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-white transition hover:brightness-110"
                style={{ background: "linear-gradient(90deg, var(--accent), var(--accent2))" }}
              >
                <Icon name="externalLink" size={14} /> Live
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  const [active, setActive] = useState("Full Stack");
  const filtered = projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-20">
      <div className="text-center">
        <span className="section-eyebrow">◆ PROJECTS</span>
        <p className="mt-5 text-xs font-semibold tracking-widest text-base-muted">
          HERE ARE SOME PROJECTS WITH FRONTEND, FULLSTACK, PYTHON, DJANGO AND ML.
        </p>
        <h2 className="mt-2 font-display text-3xl font-black sm:text-4xl">My Projects</h2>
        <div className="mx-auto mt-3 h-1 w-16 rounded-full" style={{ background: "var(--accent)" }} />
      </div>

      <div className="mt-10 flex justify-center gap-3">
        {projectCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className="rounded-xl border px-6 py-3 text-sm font-bold transition"
            style={
              active === cat
                ? {
                    borderColor: "var(--accent)",
                    background: "var(--accent-soft)",
                    color: "var(--accent)",
                  }
                : { borderColor: "rgba(255,255,255,0.1)", color: "#8b96ac" }
            }
          >
            {cat}
            {active === cat && (
              <span
                className="ml-2 inline-block h-1.5 w-1.5 rounded-full align-middle"
                style={{ background: "var(--accent)" }}
              />
            )}
          </button>
        ))}
      </div>

      <p className="mt-6 text-center text-sm text-base-muted">{filtered.length} PROJECTS</p>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <ProjectCard key={p.title} p={p} />
        ))}
      </div>
    </section>
  );
}
