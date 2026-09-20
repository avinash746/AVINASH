"use client";

import { useEffect, useMemo, useState } from "react";
import Icon from "./Icon";
import { profile, socialLinks } from "@/lib/data";

const colors = ["bg-white/5", "bg-emerald-900/60", "bg-emerald-700/70", "bg-emerald-500/80", "bg-emerald-400"];
const CELL = 15; // 12px cell + 3px gap, used to line up month labels above the grid

// Groups the flat list of { date, count, level } days from the API into
// Sunday-start weeks (columns), plus the week index where each month begins.
function buildWeeks(contributions) {
  if (!contributions?.length) return { weeks: [], monthLabels: [] };

  const byDate = new Map(contributions.map((c) => [c.date, c]));
  const sorted = [...contributions].sort((a, b) => (a.date < b.date ? -1 : 1));
  const firstDate = new Date(`${sorted[0].date}T00:00:00`);
  const lastDate = new Date(`${sorted[sorted.length - 1].date}T00:00:00`);

  const start = new Date(firstDate);
  start.setDate(start.getDate() - start.getDay());

  const weeks = [];
  const monthLabels = [];
  let cursor = new Date(start);
  let lastMonth = -1;

  while (cursor <= lastDate) {
    const week = [];
    for (let d = 0; d < 7; d++) {
      const iso = cursor.toISOString().slice(0, 10);
      week.push(byDate.get(iso) || { date: iso, count: 0, level: 0 });
      cursor.setDate(cursor.getDate() + 1);
    }
    const weekMonth = new Date(`${week[0].date}T00:00:00`).getMonth();
    if (weekMonth !== lastMonth) {
      monthLabels.push({
        index: weeks.length,
        label: new Date(`${week[0].date}T00:00:00`).toLocaleString("en-US", { month: "short" }),
      });
      lastMonth = weekMonth;
    }
    weeks.push(week);
  }

  return { weeks, monthLabels };
}

export default function GithubActivity() {
  const [state, setState] = useState({ status: "loading", data: null });
  const githubHref = socialLinks.find((s) => s.icon === "github")?.href;

  useEffect(() => {
    if (!profile.githubUsername) {
      setState({ status: "error", data: null });
      return;
    }
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${profile.githubUsername}?y=last`
        );
        if (!res.ok) throw new Error("Request failed");
        const json = await res.json();
        if (!cancelled) setState({ status: "ready", data: json });
      } catch (err) {
        if (!cancelled) setState({ status: "error", data: null });
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const { weeks, monthLabels } = useMemo(() => buildWeeks(state.data?.contributions), [state.data]);

  const totalContributions = useMemo(() => {
    if (!state.data?.contributions) return 0;
    return state.data.contributions.reduce((sum, c) => sum + c.count, 0);
  }, [state.data]);

  return (
    <section id="github" className="mx-auto max-w-6xl px-4 py-20">
      <div className="text-center">
        <span className="section-eyebrow">
          <Icon name="github" size={13} /> OPEN SOURCE
        </span>
        <h2 className="mt-5 font-display text-3xl font-black sm:text-4xl">My GitHub Activities</h2>
        <div className="mx-auto mt-3 h-1 w-16 rounded-full" style={{ background: "var(--accent)" }} />
      </div>

      <div className="glass-card mt-10 rounded-3xl p-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-display text-lg font-bold">{profile.githubUsername}</p>
            <p className="text-sm text-base-muted">Contribution Activity</p>
          </div>
          {state.status === "ready" && (
            <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400" /> Live
            </span>
          )}
        </div>

        {state.status === "loading" && (
          <p className="mt-8 text-sm text-base-muted">Loading live contribution data from GitHub…</p>
        )}

        {state.status === "error" && (
          <p className="mt-8 text-sm text-base-muted">
            Couldn&apos;t load live GitHub activity right now.{" "}
            {githubHref && (
              <a
                href={githubHref}
                target="_blank"
                rel="noreferrer"
                className="underline"
                style={{ color: "var(--accent)" }}
              >
                View it directly on GitHub
              </a>
            )}
          </p>
        )}

        {state.status === "ready" && weeks.length > 0 && (
          <>
            <div className="mt-8 overflow-x-auto">
              <div style={{ minWidth: `${weeks.length * CELL}px` }}>
                <div className="relative mb-2 h-4 text-xs text-base-muted">
                  {monthLabels.map((m) => (
                    <span key={`${m.label}-${m.index}`} className="absolute" style={{ left: `${m.index * CELL}px` }}>
                      {m.label}
                    </span>
                  ))}
                </div>
                <div className="grid grid-flow-col grid-rows-7 gap-[3px]">
                  {weeks.flatMap((week, w) =>
                    week.map((day, d) => (
                      <span
                        key={`${w}-${d}`}
                        title={`${day.date}: ${day.count} contribution${day.count === 1 ? "" : "s"}`}
                        className={`h-3 w-3 rounded-sm ${colors[day.level] || colors[0]}`}
                      />
                    ))
                  )}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm text-base-muted">
              <span>{totalContributions} contributions in the last year</span>
              <span className="flex items-center gap-1.5">
                Less
                {colors.map((c, i) => (
                  <span key={i} className={`h-3 w-3 rounded-sm ${c}`} />
                ))}
                More
              </span>
            </div>
          </>
        )}
      </div>

      {githubHref && (
        <div className="mt-8 text-center">
          <a
            href={githubHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition hover:bg-white/5"
            style={{ borderColor: "var(--accent)" }}
          >
            <Icon name="githubLucide" size={16} /> View Full GitHub Profile
          </a>
        </div>
      )}
    </section>
  );
}
