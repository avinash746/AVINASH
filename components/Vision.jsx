"use client";

import { visionItems } from "@/lib/data";
import Icon from "./Icon";

export default function Vision() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <div className="text-center">
        <span className="section-eyebrow">✦ VISION</span>
        <p className="mt-5 text-xs font-semibold tracking-widest text-base-muted">
          BUILDING SCALABLE, AI-READY WEB APPLICATIONS FROM THE GROUND UP.
        </p>
        <h2 className="mt-2 font-display text-3xl font-black sm:text-4xl">My Vision</h2>
        <div className="mx-auto mt-3 h-1 w-16 rounded-full" style={{ background: "var(--accent)" }} />
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visionItems.map((item) => (
          <div key={item.title} className="glass-card rounded-2xl p-7">
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} text-white`}
            >
              <Icon name={item.icon} size={20} />
            </span>
            <div className="mt-4 h-0.5 w-8" style={{ background: "var(--accent)" }} />
            <h3 className="mt-4 font-display text-lg font-bold">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-base-muted">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
