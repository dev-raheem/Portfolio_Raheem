"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FileDown,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { identity } from "@/lib/content";
import { container, SectionLabel } from "./ui";

const MAX = 1500;

const channels = [
  { icon: Mail, label: "Email", value: identity.email, href: `mailto:${identity.email}` },
  { icon: Phone, label: "Phone", value: identity.phone, href: identity.phoneHref },
  { icon: MessageCircle, label: "WhatsApp", value: "Chat on WhatsApp", href: identity.whatsapp },
  { icon: Linkedin, label: "LinkedIn", value: "raheemkhan458", href: identity.links.linkedin },
  { icon: Github, label: "GitHub", value: "dev-raheem", href: identity.links.github },
  { icon: FileDown, label: "Resume", value: "Download PDF", href: identity.resume, download: true },
  { icon: MapPin, label: "Based in", value: identity.locationLong },
];

const field =
  "w-full rounded-2xl border border-ink/15 bg-paper px-4 py-3.5 text-base outline-none transition-colors placeholder:text-muted/60 focus:border-red";
const labelCls = "mb-2 block text-[12px] font-bold uppercase tracking-[0.18em]";

type Status = "idle" | "sending" | "sent" | "fallback" | "invalid" | "limited";

const STATUS_TEXT: Record<Status, string> = {
  idle: "Your message goes straight to my inbox.",
  sending: "Sending…",
  sent: "Thanks! Your message is in my inbox. I'll get back to you soon.",
  fallback: `Couldn't send it from here, so your email app is opening with the message ready. If it doesn't, write to ${identity.email}.`,
  invalid: "Please check your name, email and message, then try again.",
  limited: "That's a lot of messages in a short time. Please try again later, or message me on WhatsApp.",
};

export default function Contact() {
  const empty = { name: "", email: "", phone: "", message: "" };
  const [form, setForm] = useState(empty);
  const [company, setCompany] = useState(""); // honeypot: people never see this field
  const [status, setStatus] = useState<Status>("idle");
  const openedAt = useRef(0);
  useEffect(() => {
    openedAt.current = Date.now();
  }, []);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (status !== "idle" && status !== "sending") setStatus("idle");
  };

  const body = () =>
    `${form.message}\n\n— ${form.name}\n${form.email}${form.phone ? `\n${form.phone}` : ""}`;

  /** The old way, kept as a fallback: open the visitor's email app with everything filled in. */
  const openMailApp = () => {
    const subject = encodeURIComponent(`Project enquiry from ${form.name}`);
    window.location.href = `mailto:${identity.email}?subject=${subject}&body=${encodeURIComponent(body())}`;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, company, elapsed: Date.now() - openedAt.current }),
      });
      if (res.ok) {
        setStatus("sent");
        setForm(empty);
        return;
      }
      if (res.status === 400) return setStatus("invalid");
      if (res.status === 429) return setStatus("limited");
      setStatus("fallback");
      openMailApp();
    } catch {
      setStatus("fallback");
      openMailApp();
    }
  };

  const whatsappHref = `${identity.whatsapp}?text=${encodeURIComponent(
    form.message ? body() : "Hi Raheem, I saw your portfolio and would like to talk about a project."
  )}`;

  return (
    <section id="contact" className="relative z-10 bg-paper pb-24 pt-8 md:pb-36">
      <div className={container}>
        <SectionLabel icon={Send}>Contact</SectionLabel>
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[17vw] uppercase leading-[0.88] tracking-tight sm:text-[13vw] lg:text-[160px]"
        >
          Got an idea?
          <br />
          <span className="text-red">Let&apos;s ship it.</span>
        </motion.h2>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:mt-20 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <ul className="border-t border-line">
            {channels.map(({ icon: Icon, label, value, href, download }) => {
              const inner = (
                <>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-paper transition-colors group-hover:bg-red">
                    <Icon size={18} aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-muted">{label}</span>
                    <span className="block truncate text-lg font-medium md:text-xl">{value}</span>
                  </span>
                  {href && (
                    <ArrowUpRight
                      size={20}
                      className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-red"
                      aria-hidden
                    />
                  )}
                </>
              );
              return (
                <li key={label} className="border-b border-line">
                  {href ? (
                    <a
                      href={href}
                      download={download || undefined}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="group flex items-center gap-4 py-4"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 py-4">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>

          <form onSubmit={onSubmit} className="relative rounded-3xl border border-line bg-card p-6 md:p-9">
            <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label htmlFor="c-company">Company</label>
              <input id="c-company" tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="c-name" className={labelCls}>
                  Name <span className="text-red">*</span>
                </label>
                <input id="c-name" required autoComplete="name" value={form.name} onChange={set("name")} className={field} />
              </div>
              <div>
                <label htmlFor="c-email" className={labelCls}>
                  Email <span className="text-red">*</span>
                </label>
                <input
                  id="c-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={set("email")}
                  className={field}
                />
              </div>
            </div>
            <div className="mt-5">
              <label htmlFor="c-phone" className={labelCls}>
                Phone <span className="font-medium normal-case tracking-normal text-muted">(optional)</span>
              </label>
              <input id="c-phone" type="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} className={field} />
            </div>
            <div className="mt-5">
              <label htmlFor="c-msg" className={labelCls}>
                Message <span className="text-red">*</span>
              </label>
              <textarea
                id="c-msg"
                required
                rows={6}
                maxLength={MAX}
                value={form.message}
                onChange={set("message")}
                placeholder="Tell me about the project, the timeline and the budget."
                className={`${field} resize-none`}
              />
              <p className="mt-1.5 text-right text-xs tabular-nums text-muted">
                {form.message.length}/{MAX}
              </p>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={status === "sending"}
                className="group inline-flex items-center gap-2 rounded-full bg-red px-6 py-3.5 font-medium text-on-red transition-transform hover:scale-[1.03] active:scale-95 disabled:cursor-wait disabled:opacity-80 disabled:hover:scale-100"
              >
                {status === "sending" ? (
                  <>
                    Sending <Loader2 size={17} className="animate-spin" aria-hidden />
                  </>
                ) : status === "sent" ? (
                  <>
                    Sent <Check size={17} aria-hidden />
                  </>
                ) : (
                  <>
                    Send message
                    <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-5 py-3.5 font-medium transition-colors hover:bg-ink hover:text-paper"
              >
                <MessageCircle size={17} aria-hidden /> Send on WhatsApp
              </a>
            </div>
            <p
              className={`mt-4 flex items-start gap-2 text-sm ${status === "sent" ? "font-medium text-ink" : status === "invalid" || status === "limited" ? "text-red" : "text-muted"}`}
              aria-live="polite"
            >
              {status === "sent" && (
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-red text-on-red">
                  <Check size={11} strokeWidth={3} aria-hidden />
                </span>
              )}
              {STATUS_TEXT[status]}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
