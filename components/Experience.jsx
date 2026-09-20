"use client";

import { experience } from "@/lib/data";
import Icon from "./Icon";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-4 py-20">
      <div className="text-center">
        <span className="section-eyebrow">● JOB EXPERIENCE</span>
        <p className="mt-5 text-xs font-semibold tracking-widest text-base-muted">JOB EXPERIENCE</p>
        <h2 className="mt-2 font-display text-3xl font-black sm:text-4xl">My Journey in Web Development</h2>
        <div className="mx-auto mt-3 h-1 w-16 rounded-full" style={{ background: "var(--accent)" }} />
      </div>

      <div className="relative mt-14 border-l-2 border-white/10 pl-10">
        {experience.map((job) => (
          <div key={job.role} className="relative">
            <span className="absolute -left-[3.05rem] top-8 h-3 w-3 rounded-full bg-emerald-400" />
            <div className="glass-card rounded-2xl p-8">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white">
                  <Icon name="briefcase" size={22} />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-sm text-base-muted">
                    <span className="font-semibold">{job.period}</span>
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                      {job.status}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-bold">{job.role}</h3>
                  <p className="font-semibold text-emerald-400">{job.company}</p>
                </div>
              </div>

              <p className="mt-4 text-sm text-base-muted">{job.subtitle}</p>

              <p
                className="mt-4 border-l-2 pl-4 text-sm leading-relaxed text-base-muted"
                style={{ borderColor: "#10b981" }}
              >
                {job.description}
              </p>

              <h4 className="mt-6 flex items-center gap-2 font-display text-lg font-bold">
                <span className="h-4 w-1 rounded-full bg-emerald-400" />
                Key Contributions &amp; Responsibilities
              </h4>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {job.contributions.map((c) => (
                  <div key={c.title} className="rounded-xl bg-white/[0.03] p-5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300">
                      <Icon name={c.icon} size={17} />
                    </span>
                    <h5 className="mt-3 font-semibold">{c.title}</h5>
                    <p className="mt-1 text-sm text-base-muted">{c.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
