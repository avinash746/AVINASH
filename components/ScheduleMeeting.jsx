"use client";

import { profile } from "@/lib/data";
import Icon from "./Icon";

export default function ScheduleMeeting() {
  const meetingHref = profile.meetingLink || "#contact";
  const isExternalMeeting = Boolean(profile.meetingLink);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="glass-card relative overflow-hidden rounded-3xl p-10 sm:p-14">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(circle at 15% 20%, var(--accent-soft), transparent 45%), radial-gradient(circle at 85% 0%, rgba(236,72,153,0.10), transparent 40%)",
          }}
        />
        <div className="relative flex flex-col items-center justify-between gap-10 sm:flex-row">
          <div className="flex flex-wrap gap-3">
            <a
              href={meetingHref}
              {...(isExternalMeeting ? { target: "_blank", rel: "noreferrer" } : {})}
              className="flex items-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-bold shadow-glow transition hover:brightness-110"
              style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
            >
              <Icon name="calendar" size={16} /> Schedule a Meeting
              <Icon name="chevronRight" size={15} />
            </a>
            <a
              href={`https://wa.me/${profile.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-bold transition hover:bg-white/10"
            >
              <Icon name="whatsapp" className="text-emerald-400" size={16} /> WhatsApp Instead
            </a>
          </div>

          <div className="relative flex h-40 w-40 shrink-0 items-center justify-center rounded-full border border-dashed border-white/15">
            <span className="absolute -top-2 right-2 rounded-full bg-emerald-500/20 px-3 py-1 text-[10px] font-bold text-emerald-300">
              FREE
            </span>
            <div
              className="flex h-28 w-28 flex-col items-center justify-center rounded-2xl"
              style={{ background: "linear-gradient(160deg, var(--accent), var(--accent2))" }}
            >
              <Icon name="calendar" className="text-white" size={22} />
              <span className="mt-2 font-display text-lg font-black text-white">30 Min</span>
              <span className="text-[10px] font-semibold text-white/80">FREE CALL</span>
            </div>
            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-sky-500/15 px-3 py-1 text-[10px] font-bold text-sky-300">
              ONLINE
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
