"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Globe, Mail } from "lucide-react";

function GitHubSVG({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedInSVG({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
import WarpSection from "@/components/cosmos/warp-section";
import SectionHeading from "@/components/ui/section-heading";
import { identity } from "@/lib/universe-data";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

/**
 * SIGNAL TERMINAL — deep-space transmission station.
 * The terminal boots line by line, fields initialize like shell commands,
 * and transmission launches a rocket along a curved trajectory toward a
 * distant planet. When the beam connects: SIGNAL RECEIVED.
 */

const BOOT_LINES = [
  "ESTABLISHING UPLINK ...",
  "DEEP SPACE NETWORK: ONLINE",
  `RELAY TARGET: ${identity.name.toUpperCase()} // ${identity.location.toUpperCase()}`,
  "CHANNEL OPEN. AWAITING TRANSMISSION_",
];

type Stage = "idle" | "launching" | "received";

function BootSequence({ onDone }: { onDone: () => void }) {
  const [lineIdx, setLineIdx] = useState(0);
  const [chars, setChars] = useState(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) {
      setLineIdx(BOOT_LINES.length);
      onDone();
      return;
    }
    if (lineIdx >= BOOT_LINES.length) {
      onDone();
      return;
    }
    const line = BOOT_LINES[lineIdx];
    if (chars < line.length) {
      const t = setTimeout(() => setChars((c) => c + 2), 18);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setLineIdx((i) => i + 1);
      setChars(0);
    }, 220);
    return () => clearTimeout(t);
  }, [lineIdx, chars, onDone, reduced]);

  return (
    <div className="space-y-1 font-mono text-[10px] leading-relaxed text-starlight/50 md:text-[11px] overflow-hidden">
      {BOOT_LINES.slice(0, reduced ? BOOT_LINES.length : lineIdx + 1).map((line, i) => (
        <p key={i}>
          <span style={{ color: "var(--c-pulsar)" }}>$</span>{" "}
          {reduced || i < lineIdx ? line : line.slice(0, chars)}
        </p>
      ))}
    </div>
  );
}

function TerminalField({
  command,
  value,
  onChange,
  type = "text",
  multiline = false,
}: {
  command: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  multiline?: boolean;
}) {
  const shared =
    "w-full bg-transparent font-mono text-sm text-starlight placeholder:text-starlight/25 focus:outline-none";
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] text-starlight/45">
        <span style={{ color: "var(--c-accent)" }}>&gt;</span> {command}
      </span>
      <div className="border-b border-starlight/15 pb-2 transition-colors focus-within:border-[var(--c-pulsar)]">
        {multiline ? (
          <textarea
            required
            rows={4}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="// type your message"
            className={`${shared} resize-none`}
          />
        ) : (
          <input
            required
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="// awaiting input"
            className={shared}
          />
        )}
      </div>
    </label>
  );
}

export default function SignalTerminal() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [booted, setBooted] = useState(false);
  const [stage, setStage] = useState<Stage>("idle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const reduced = usePrefersReducedMotion();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (stage !== "idle") return;
    setStage("launching");

    const flightMs = reduced ? 0 : 2400;
    setTimeout(() => {
      setStage("received");
      const subject = encodeURIComponent(`Transmission from ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:${identity.email}?subject=${subject}&body=${body}`;
    }, flightMs);
  };

  return (
    <WarpSection id="contact">
      <SectionHeading index="07" title="Transmission Station" subtitle="DEEP_SPACE_UPLINK" />

      <div ref={sectionRef} className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        {/* ---------- the terminal ---------- */}
        <div className="panel-cosmic relative overflow-hidden rounded-xl">
          {/* terminal chrome */}
          <div className="flex items-center gap-2 border-b border-starlight/10 px-5 py-3.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-cosmic-gold/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-pulsar/70" />
            <span className="ml-3 font-mono text-[10px] tracking-[0.3em] text-starlight/40">
              SIGNAL_TERMINAL v2.0.35
            </span>
          </div>

          <div className="relative p-6 md:p-8">
            {inView && <BootSequence onDone={() => setBooted(true)} />}

            <AnimatePresence>
              {booted && stage !== "received" && (
                <motion.form
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.6 }}
                  onSubmit={handleSubmit}
                  className="mt-7 space-y-6"
                >
                  <TerminalField command="initialize_name" value={name} onChange={setName} />
                  <TerminalField command="initialize_email" value={email} onChange={setEmail} type="email" />
                  <TerminalField command="transmit_message" value={message} onChange={setMessage} multiline />

                  <button
                    type="submit"
                    disabled={stage === "launching"}
                    className="group relative w-full overflow-hidden border border-[var(--c-accent)] bg-[var(--c-accent-soft)] py-4 font-mono text-xs uppercase tracking-[0.35em] text-starlight transition-all hover:shadow-[0_0_36px_-8px_var(--c-accent)] disabled:opacity-80"
                  >
                    {stage === "launching" ? "TRANSMITTING ▒▒▒▒▒░░░" : "▲ LAUNCH TRANSMISSION"}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>

            {/* success state */}
            <AnimatePresence>
              {stage === "received" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.7 }}
                  className="mt-8 py-8 text-center"
                >
                  <p className="font-display text-xl tracking-[0.2em] text-glow" style={{ color: "var(--c-pulsar)" }}>
                    SIGNAL RECEIVED
                  </p>
                  <p className="mt-3 font-mono text-[11px] tracking-[0.2em] text-starlight/50">
                    BEAM LOCKED ON DESTINATION PLANET · REPLY INBOUND
                  </p>
                  <button
                    onClick={() => setStage("idle")}
                    className="mt-6 font-mono text-[10px] tracking-[0.3em] text-starlight/40 underline-offset-4 hover:text-starlight hover:underline"
                  >
                    OPEN NEW CHANNEL
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ---------- rocket trajectory overlay ---------- */}
          <AnimatePresence>
            {stage === "launching" && !reduced && (
              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-0 z-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="absolute inset-0 bg-void/70" />
                {/* destination planet */}
                <div
                  className="absolute right-8 top-8 h-10 w-10 rounded-full"
                  style={{
                    background: "radial-gradient(circle at 35% 30%, var(--c-pulsar) 0%, #064950 55%, #021318 90%)",
                    boxShadow: "0 0 30px -6px var(--c-pulsar)",
                  }}
                />
                {/* rocket on a curved climb */}
                <motion.div
                  className="absolute bottom-10 left-10 font-mono text-xl"
                  initial={{ x: 0, y: 0, rotate: 0 }}
                  animate={{
                    x: ["0%", "30vw", "calc(100vw - 100vw + 60vw)"],
                    y: [0, -60, -240],
                    rotate: [45, 30, 20],
                  }}
                  transition={{ duration: 2.2, ease: [0.3, 0, 0.4, 1] }}
                  style={{ color: "var(--c-gold)" }}
                >
                  ▲
                  <motion.span
                    className="absolute -bottom-1 -left-1 block h-8 w-1 rounded-full blur-[2px]"
                    style={{
                      background: "linear-gradient(to bottom, var(--c-gold), transparent)",
                      rotate: 45,
                    }}
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 0.18, repeat: Infinity }}
                  />
                </motion.div>
                {/* signal beam to the planet */}
                <motion.div
                  className="absolute right-12 top-12 h-px origin-right"
                  style={{
                    background: "linear-gradient(to left, var(--c-pulsar), transparent)",
                    rotate: 32,
                    width: "60%",
                  }}
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: [0, 1, 1] }}
                  transition={{ duration: 0.8, delay: 1.5 }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ---------- direct channels ---------- */}
        <div className="space-y-5">
          <p className="font-body text-sm leading-relaxed text-starlight/60">
            Prefer a direct frequency? These channels are always open across
            the void.
          </p>
          {[
            { icon: Mail, label: "EMAIL_RELAY", value: identity.email, href: `mailto:${identity.email}` },
            { icon: GitHubSVG, label: "CODE_ARCHIVE", value: "github.com/dev-raheem", href: identity.links.github },
            { icon: LinkedInSVG, label: "PROFESSIONAL_NET", value: "linkedin.com/in/raheemkhan458", href: identity.links.linkedin },
            { icon: Globe, label: "PORTFOLIO_MIRROR", value: "portfolio-raheem-khan.vercel.app", href: identity.links.portfolio },
          ].map(({ icon: Icon, label, value, href }) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="panel-cosmic group flex items-center gap-4 rounded-lg p-4 transition-all hover:translate-x-1"
            >
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-starlight/15 transition-colors group-hover:border-[var(--c-pulsar)]"
                style={{ color: "var(--c-pulsar)" }}
              >
                <Icon size={16} />
              </span>
              <span>
                <span className="block font-mono text-[9px] tracking-[0.3em] text-starlight/40">
                  {label}
                </span>
                <span className="mt-0.5 block font-body text-sm text-starlight/80">
                  {value}
                </span>
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </WarpSection>
  );
}
