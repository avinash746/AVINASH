"use client";

import { training } from "@/lib/data";
import Icon from "./Icon";

export default function Training() {
  if (!training?.length) return null;

  return (
    <section id="training" className="mx-auto max-w-5xl px-4 py-20">
      <div className="text-center">
        <span className="section-eyebrow">● TRAINING</span>
        <p className="mt-5 text-xs font-semibold tracking-widest text-base-muted">
          PROFESSIONAL TRAINING PROGRAMS
        </p>
        <h2 className="mt-2 font-display text-3xl font-black sm:text-4xl">Training</h2>
        <div className="mx-auto mt-3 h-1 w-16 rounded-full" style={{ background: "var(--accent)" }} />
      </div>

      <div className="relative mt-14 border-l-2 border-white/10 pl-10">
        {training.map((t) => (
          <div key={t.title} className="relative mb-10 last:mb-0">
            <span className="absolute -left-[3.05rem] top-8 h-3 w-3 rounded-full bg-amber-400" />
            <div className="glass-card rounded-2xl p-7">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white">
                  <Icon name={t.icon || "graduationCap"} size={20} />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-sm text-base-muted">
                    <span>{t.period}</span>
                    <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-bold text-amber-300">
                      {t.status}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-xl font-bold">{t.title}</h3>
                  <p className="font-semibold text-amber-400">{t.company}</p>
                  {t.location && <p className="text-sm text-base-muted">{t.location}</p>}
                </div>
              </div>

              {t.description && (
                <p
                  className="mt-4 border-l-2 pl-4 text-sm leading-relaxed text-base-muted"
                  style={{ borderColor: "#f59e0b" }}
                >
                  {t.description}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
