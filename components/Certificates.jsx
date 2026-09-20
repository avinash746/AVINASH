"use client";

import { useState } from "react";
import { certificates } from "@/lib/data";
import Icon from "./Icon";

function CertificateCard({ cert }) {
  const [imgError, setImgError] = useState(false);

  return (
    <a
      href={cert.url}
      target="_blank"
      rel="noreferrer"
      className="glass-card group block overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:shadow-glow"
    >
      <div className="relative flex h-40 items-center justify-center overflow-hidden bg-white/5">
        {!imgError && cert.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cert.image}
            alt={cert.title}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            className="flex h-16 w-16 items-center justify-center rounded-2xl"
            style={{ background: "linear-gradient(135deg, var(--accent), var(--accent2))" }}
          >
            <Icon name="award" size={28} className="text-white" />
          </div>
        )}

        <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
          <span className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-white">
            <Icon name="externalLink" size={14} /> View Certificate
          </span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-display text-base font-bold leading-snug">{cert.title}</h3>
        <p className="mt-1.5 text-sm text-base-muted">
          {cert.issuer}
          {cert.date ? ` · ${cert.date}` : ""}
        </p>
      </div>
    </a>
  );
}

export default function Certificates() {
  if (!certificates?.length) return null;

  return (
    <section id="certificates" className="mx-auto max-w-6xl px-4 py-20">
      <div className="text-center">
        <span className="section-eyebrow">
          <Icon name="award" size={13} /> CERTIFICATES
        </span>
        <h2 className="mt-5 font-display text-3xl font-black sm:text-4xl">My Certificates</h2>
        <p className="mt-3 text-sm text-base-muted">Click any certificate to open and verify it.</p>
        <div className="mx-auto mt-3 h-1 w-16 rounded-full" style={{ background: "var(--accent)" }} />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {certificates.map((cert) => (
          <CertificateCard key={`${cert.issuer}-${cert.title}`} cert={cert} />
        ))}
      </div>
    </section>
  );
}
