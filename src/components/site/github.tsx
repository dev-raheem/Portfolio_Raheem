"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { identity, projects, type Project } from "@/lib/content";
import { container, SectionLabel } from "./ui";
import { useProjectDialog } from "./work";

const handle = identity.links.github.replace(/^https?:\/\/github\.com\//, "");
const repoName = (url: string) => url.replace(/^https?:\/\/github\.com\//, "");

function RepoCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-card transition-transform duration-300 hover:-translate-y-1.5"
    >
      <button
        type="button"
        onClick={onOpen}
        className="relative flex h-44 flex-col justify-between overflow-hidden p-5 text-left text-white"
        style={{ background: project.color }}
        aria-label={`${project.name} — open details`}
      >
        <span className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.2em] opacity-80">
          {project.type}
          <Github size={18} aria-hidden />
        </span>
        <span className="font-display text-[40px] uppercase leading-[0.9] transition-transform duration-300 group-hover:translate-x-1">
          {project.name}
        </span>
      </button>
      <div className="flex flex-1 flex-col p-5">
        <p className="leading-relaxed text-muted">{project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((t) => (
            <li
              key={t}
              className={
                t === "TypeScript"
                  ? "rounded-full bg-ink px-2.5 py-1 text-[11px] font-semibold text-paper"
                  : "rounded-full border border-ink/20 px-2.5 py-1 text-[11px] font-semibold"
              }
            >
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-w-0 items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-red hover:text-on-red"
            >
              <Github size={16} aria-hidden />
              <span className="truncate">{repoName(project.github)}</span>
            </a>
          )}
          <button
            type="button"
            onClick={onOpen}
            className="shrink-0 text-sm font-semibold underline-offset-4 hover:text-red hover:underline"
          >
            Details
          </button>
        </div>
      </div>
    </motion.article>
  );
}

/** Projects whose code is public on GitHub. */
export default function GitHubSection() {
  const { openProject, dialog } = useProjectDialog();
  const list = projects.filter((p) => p.kind === "code");

  return (
    <section id="github" className="relative z-10 bg-paper py-24 md:py-36">
      <div className={container}>
        <SectionLabel icon={Github}>Open source · {list.length} more projects</SectionLabel>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-[17vw] uppercase leading-[0.88] tracking-tight sm:text-[13vw] lg:text-[150px]">
            On <span className="text-red">GitHub.</span>
          </h2>
          <p className="max-w-md text-lg leading-relaxed text-muted">
            More things I&apos;ve built, mostly in TypeScript. The code is public — open any repo and read it.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 md:mt-16">
          {list.map((p, i) => (
            <RepoCard key={p.id} project={p} index={i} onOpen={() => openProject(p)} />
          ))}
          <motion.a
            href={identity.links.github}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="group flex min-h-[320px] flex-col justify-between rounded-3xl bg-ink p-7 text-paper"
          >
            <Github size={40} aria-hidden />
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.22em] text-paper/60">All repositories</p>
              <p className="mt-2 font-display text-[44px] uppercase leading-[0.9]">
                github.com/
                <br />
                <span className="text-red">{handle}</span>
              </p>
              <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-red px-5 py-3 font-medium text-on-red transition-transform group-hover:scale-[1.03]">
                Follow on GitHub <ArrowUpRight size={17} aria-hidden />
              </span>
            </div>
          </motion.a>
        </div>
      </div>
      {dialog}
    </section>
  );
}
