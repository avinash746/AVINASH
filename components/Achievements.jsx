"use client";

import { achievements } from "@/lib/data";
import Icon from "./Icon";

export default function Achievements() {
  if (!achievements?.length) return null;

  return (
    <section id="achievements" className="mx-auto max-w-6xl px-4 py-20">
      <div className="text-center">
        <span className="section-eyebrow">
          <Icon name="award" size={13} /> ACHIEVEMENTS
        </span>
        <h2 className="mt-5 font-display text-3xl font-black sm:text-4xl">Achievements</h2>
        <div className="mx-auto mt-3 h-1 w-16 rounded-full" style={{ background: "var(--accent)" }} />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {achievements.map((a) => {
          const Card = (
            <div
              className={`glass-card flex h-full items-start gap-4 rounded-2xl p-6 transition hover:-translate-y-1 hover:shadow-glow${
                a.url ? " cursor-pointer" : ""
              }`}
            >
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white"
                style={{ background: "linear-gradient(135deg, var(--accent), var(--accent2))" }}
              >
                <Icon name={a.icon || "award"} size={22} />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold leading-snug">{a.title}</h3>
                {a.org && <p className="mt-1 text-sm font-semibold text-base-muted">{a.org}</p>}
                <p className="mt-2 text-sm leading-relaxed text-base-muted">{a.description}</p>
                {a.url && (
                  <span
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold"
                    style={{ color: "var(--accent)" }}
                  >
                    <Icon name="externalLink" size={12} /> View Proof
                  </span>
                )}
              </div>
            </div>
          );

          return a.url ? (
            <a key={a.title} href={a.url} target="_blank" rel="noreferrer" className="block">
              {Card}
            </a>
          ) : (
            <div key={a.title}>{Card}</div>
          );
        })}
      </div>
    </section>
  );
}
