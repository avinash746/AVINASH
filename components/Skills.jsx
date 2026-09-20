"use client";

import {
  frontendSkills,
  backendSkills,
  frameworkSkills,
  cloudSkills,
  toolSkills,
  databaseSkills,
  testingSkills,
  aiSkills,
  marqueeIcons,
} from "@/lib/data";
import Icon from "./Icon";

const iconKey = (name) => name.toLowerCase().replace(/[^a-z0-9]/g, "").replace("nextjs", "nextjs");

function SkillGrid({ title, accentClass, items }) {
  return (
    <div className="glass-card rounded-2xl p-6">
      <h3 className={`flex items-center gap-2 text-lg font-bold ${accentClass}`}>
        <span className="h-4 w-1 rounded-full bg-current" />
        {title}
      </h3>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {items.map((skill) => (
          <div
            key={skill}
            className="flex flex-col items-center gap-2 rounded-xl border border-white/5 bg-white/[0.02] px-3 py-4 text-center transition hover:border-white/15"
          >
            <Icon name={iconKey(skill)} size={26} />
            <span className="text-xs text-base-muted">{skill}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-20">
      <div className="text-center">
        <span className="section-eyebrow">&lt;/&gt; SKILLS</span>
        <p className="mt-5 text-xs font-semibold tracking-widest text-base-muted">
          TECHNOLOGIES &amp; TOOLS
        </p>
        <h2 className="mt-2 font-display text-3xl font-black sm:text-4xl">Skills</h2>
        <div className="mx-auto mt-3 h-1 w-16 rounded-full" style={{ background: "var(--accent)" }} />
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SkillGrid title="Frontend" accentClass="text-sky-400" items={frontendSkills} />
        <SkillGrid title="Backend" accentClass="text-purple-400" items={backendSkills} />
        <SkillGrid title="Frameworks & APIs" accentClass="text-rose-400" items={frameworkSkills} />
        <SkillGrid title="Cloud & DevOps" accentClass="text-amber-400" items={cloudSkills} />
        <SkillGrid title="Databases" accentClass="text-orange-400" items={databaseSkills} />
        <SkillGrid title="Testing" accentClass="text-lime-400" items={testingSkills} />
        <SkillGrid title="AI & ML" accentClass="text-fuchsia-400" items={aiSkills} />
        <SkillGrid title="Tools" accentClass="text-emerald-400" items={toolSkills} />
      </div>

      <div className="glass-card mt-8 overflow-hidden rounded-2xl py-6">
        <div className="flex w-[200%] animate-marquee gap-10">
          {[...marqueeIcons, ...marqueeIcons].map((name, i) => (
            <span key={i} className="flex h-10 w-10 shrink-0 items-center justify-center text-white/80">
              <Icon name={name} size={28} />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
