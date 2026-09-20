"use client";

import { education } from "@/lib/data";
import Icon from "./Icon";

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-5xl px-4 py-20">
      <div className="text-center">
        <span className="section-eyebrow">● EDUCATION</span>
        <p className="mt-5 text-xs font-semibold tracking-widest text-base-muted">
          HERE&apos;S MY EDUCATIONAL BACKGROUND DETAILS
        </p>
        <h2 className="mt-2 font-display text-3xl font-black sm:text-4xl">Educational Background</h2>
        <div className="mx-auto mt-3 h-1 w-16 rounded-full" style={{ background: "var(--accent)" }} />
      </div>

      <div className="relative mt-14 border-l-2 border-white/10 pl-10">
        {education.map((ed, i) => (
          <div key={ed.title} className="relative mb-10 last:mb-0">
            <span
              className="absolute -left-[3.05rem] top-8 h-3 w-3 rounded-full"
              style={{ background: i === 0 ? "var(--accent)" : "#ec4899" }}
            />
            <div className="glass-card rounded-2xl p-7">
              <div className="flex items-start gap-4">
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white ${
                    i === 0 ? "bg-sky-500" : "bg-fuchsia-500"
                  }`}
                >
                  <Icon name={ed.icon} size={20} />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-sm text-base-muted">
                    <span>{ed.period}</span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        ed.statusColor === "green"
                          ? "bg-emerald-500/15 text-emerald-300"
                          : "bg-sky-500/15 text-sky-300"
                      }`}
                    >
                      {ed.status}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-xl font-bold">{ed.title}</h3>
                </div>
              </div>

              <div className="mt-4 space-y-1 text-sm">
                {ed.faculty && (
                  <p>
                    <span className="font-semibold text-sky-400">Faculty:</span>{" "}
                    <span className="text-base-muted">{ed.faculty}</span>
                  </p>
                )}
                {ed.department && (
                  <p>
                    <span className="font-semibold text-sky-400">Department:</span>{" "}
                    <span className="text-base-muted">{ed.department}</span>
                  </p>
                )}
              </div>

              {ed.school && <p className="mt-4 font-display text-lg font-bold">{ed.school}</p>}
              {ed.location && <p className="text-sm text-base-muted">{ed.location}</p>}

              {ed.result && (
                <div className="mt-5 flex flex-wrap gap-3">
                  <Pill label="Result" value={ed.result} color="fuchsia" />
                  <Pill label="Year" value={ed.year} color="violet" />
                  <Pill label="Group" value={ed.group} color="fuchsia" />
                  <Pill label="Board" value={ed.board} color="violet" />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Pill({ label, value, color }) {
  return (
    <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs">
      <span className={color === "fuchsia" ? "font-bold text-fuchsia-400" : "font-bold text-violet-400"}>
        {label}:
      </span>{" "}
      {value}
    </span>
  );
}
