"use client";

import { useState } from "react";
import { contactInfo, profile } from "@/lib/data";
import { sendContactMessage } from "@/lib/contact-api";
import Icon from "./Icon";

const initialForm = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ state: "idle", message: "" });

  const onChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus({ state: "error", message: "Please fill in your name, email, and message." });
      return;
    }
    setStatus({ state: "loading", message: "" });
    try {
      await sendContactMessage(form);
      setStatus({ state: "success", message: "Message sent! I'll get back to you soon." });
      setForm(initialForm);
    } catch (err) {
      setStatus({
        state: "error",
        message: err.message || "Could not send message. Please try again later.",
      });
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-20">
      <div className="text-center">
        <span className="section-eyebrow">
          <Icon name="message" size={13} /> CONTACT
        </span>
        <p className="mt-5 text-xs font-semibold tracking-widest text-base-muted">
          LET&apos;S BUILD SOMETHING GREAT TOGETHER
        </p>
        <h2 className="mt-2 font-display text-3xl font-black sm:text-4xl">Get In Touch</h2>
        <div className="mx-auto mt-3 h-1 w-16 rounded-full" style={{ background: "var(--accent)" }} />
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-5">
        <div className="glass-card space-y-6 rounded-3xl p-8 lg:col-span-2">
          <div>
            <h3 className="font-display text-xl font-bold">Contact Information</h3>
            <p className="mt-1 text-sm text-base-muted">
              Have a project in mind or just want to say hi? Fill out the form and I&apos;ll respond within
              a day or two.
            </p>
          </div>
          <ContactRow icon="mapPin" label={contactInfo.location} />
          <ContactRow icon="mail" label={contactInfo.email} href={`mailto:${contactInfo.email}`} />
          <ContactRow icon="phone" label={contactInfo.phone} href={`tel:${contactInfo.phone.replace(/\s/g, "")}`} />
          {profile.whatsapp && (
            <ContactRow
              icon="whatsapp"
              label="Chat on WhatsApp"
              href={`https://wa.me/${profile.whatsapp}`}
              external
            />
          )}
        </div>

        <form onSubmit={onSubmit} className="glass-card space-y-5 rounded-3xl p-8 lg:col-span-3">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field label="Your Name" name="name" value={form.name} onChange={onChange} placeholder="Avinash Kumar" />
            <Field
              label="Your Email"
              name="email"
              type="email"
              value={form.email}
              onChange={onChange}
              placeholder="you@example.com"
            />
          </div>
          <Field
            label="Subject"
            name="subject"
            value={form.subject}
            onChange={onChange}
            placeholder="Let's work together"
          />
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-base-muted">Message</label>
            <textarea
              name="message"
              rows={5}
              value={form.message}
              onChange={onChange}
              placeholder="Tell me a bit about your project or opportunity..."
              className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)]"
            />
          </div>

          <button
            type="submit"
            disabled={status.state === "loading"}
            className="flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white transition hover:brightness-110 disabled:opacity-60 sm:w-auto"
            style={{ background: "linear-gradient(90deg, var(--accent), var(--accent2))" }}
          >
            <Icon name="send" size={16} />
            {status.state === "loading" ? "Sending..." : "Send Message"}
          </button>

          {status.state === "success" && (
            <p className="rounded-xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">{status.message}</p>
          )}
          {status.state === "error" && (
            <p className="rounded-xl bg-rose-500/10 px-4 py-3 text-sm text-rose-300">{status.message}</p>
          )}
        </form>
      </div>
    </section>
  );
}

function Field({ label, name, value, onChange, placeholder, type = "text" }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-base-muted">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)]"
      />
    </div>
  );
}

function ContactRow({ icon, label, href, external }) {
  const content = (
    <div className="flex items-center gap-3">
      <span
        className="flex h-10 w-10 items-center justify-center rounded-lg text-white"
        style={{ background: "linear-gradient(135deg, var(--accent), var(--accent2))" }}
      >
        <Icon name={icon} size={16} />
      </span>
      <span className="text-sm text-base-muted">{label}</span>
    </div>
  );
  return href ? (
    <a
      href={href}
      className="block transition hover:opacity-80"
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {content}
    </a>
  ) : (
    content
  );
}
