"use client";

import { motion } from "framer-motion";

export default function SectionHeading({
  index,
  title,
  subtitle,
}: {
  index: string;
  title: string;
  subtitle: string;
}) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="mb-14 md:mb-20"
    >
      <p className="mb-3 font-mono text-[11px] tracking-[0.4em] text-starlight/40">
        <span style={{ color: "var(--c-accent)" }}>{index}</span> // {subtitle}
      </p>
      <h2 className="font-display text-3xl font-bold uppercase tracking-wider text-starlight text-glow md:text-5xl">
        {title}
      </h2>
      <div
        className="mt-5 h-px w-24"
        style={{
          background:
            "linear-gradient(to right, var(--c-accent), transparent)",
        }}
      />
    </motion.header>
  );
}
