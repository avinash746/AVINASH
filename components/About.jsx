"use client";

import { useState } from "react";
import { profile } from "@/lib/data";
import RotatingRole from "./RotatingRole";

export default function About() {
  const [photoError, setPhotoError] = useState(false);

  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-20">
      <div className="text-center">
        <span className="section-eyebrow">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--accent)" }} />
          About Me
        </span>
        <h2 className="mt-5 font-display text-3xl font-black sm:text-4xl">
          Meet <span className="text-gradient">{profile.name}</span>
        </h2>
        <div className="mx-auto mt-3 h-1 w-16 rounded-full" style={{ background: "var(--accent)" }} />
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-stretch">
        <div
          className="relative min-h-[320px] overflow-hidden rounded-3xl"
          style={{ background: "linear-gradient(160deg, var(--accent), var(--accent2))" }}
        >
          {!photoError && profile.photoAbout ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={profile.photoAbout}
              alt={profile.name}
              onError={() => setPhotoError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display text-8xl font-black text-white/90">{profile.initials}</span>
            </div>
          )}
        </div>

        <div className="glass-card rounded-3xl p-8">
          <h3 className="font-display text-2xl font-black">{profile.name}</h3>
          <p className="mt-1 flex min-h-[1.6em] items-center text-sm font-semibold" style={{ color: "var(--accent)" }}>
            <RotatingRole prefix="" />
          </p>
          <div className="mt-4 h-1 w-10 rounded-full" style={{ background: "var(--accent)" }} />
          <p className="mt-5 leading-relaxed text-base-muted">{profile.aboutLong}</p>
        </div>
      </div>
    </section>
  );
}
