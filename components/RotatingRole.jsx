"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/data";

/**
 * Cycles through profile.roles (Software Developer, Full Stack Developer, ...)
 * with a small typing effect. Used on the Home and About sections so the
 * title keeps changing instead of staying static.
 */
export default function RotatingRole({ className = "", prefix = "" }) {
  const roles = profile.roles?.length ? profile.roles : [profile.role];
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex % roles.length];
    const typingSpeed = deleting ? 40 : 80;

    const timeout = setTimeout(() => {
      if (!deleting) {
        const next = currentRole.slice(0, text.length + 1);
        setText(next);
        if (next === currentRole) {
          setTimeout(() => setDeleting(true), 1200);
        }
      } else {
        const next = currentRole.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDeleting(false);
          setRoleIndex((i) => (i + 1) % roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [text, deleting, roleIndex, roles]);

  return (
    <span className={className}>
      {prefix}
      {text}
      <span className="animate-pulse" style={{ color: "var(--accent)" }}>
        |
      </span>
    </span>
  );
}
