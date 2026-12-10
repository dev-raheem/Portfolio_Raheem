"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Award, Briefcase, Building2, CalendarDays, GraduationCap } from "lucide-react";
import { certifications, education, experience } from "@/lib/content";
import { container, SectionLabel, SectionTitle } from "./ui";

const rowAnim = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
};

function Period({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.16em] text-red md:col-span-2 lg:col-span-1">
      <CalendarDays size={15} strokeWidth={2.4} aria-hidden />
      {children}
    </p>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="relative z-10 bg-paper py-24 md:py-36">
      <div className={container}>
        <SectionLabel icon={Briefcase}>Experience</SectionLabel>
        <SectionTitle>2.5+ years full stack</SectionTitle>
      </div>

      <ol className="mt-12 border-t border-line md:mt-16">
        {experience.map((job) => (
          <motion.li
            key={job.company + job.role}
            {...rowAnim}
            className="group border-b border-line transition-colors hover:bg-card"
          >
            <div className={`${container} grid gap-4 py-8 md:grid-cols-2 md:gap-x-10 md:gap-y-5 md:py-10 lg:grid-cols-[220px_1fr_1fr] lg:items-center lg:gap-10`}>
              <Period>{job.period}</Period>
              <div>
                <h3 className="font-display text-[36px] uppercase leading-[0.95] transition-transform duration-300 group-hover:translate-x-2 md:text-[52px]">
                  {job.role}
                </h3>
                <p className="mt-2 flex flex-wrap items-center gap-x-2 text-muted">
                  <Building2 size={16} aria-hidden />
                  <span className="font-semibold text-ink/80">{job.company}</span>
                  <span>· {job.meta}</span>
                </p>
              </div>
              <div>
                {job.text && <p className="leading-relaxed text-muted">{job.text}</p>}
                {job.points && (
                  <ul className="space-y-2">
                    {job.points.map((pt) => (
                      <li key={pt} className="flex gap-3 leading-relaxed text-muted">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red" aria-hidden />
                        {pt}
                      </li>
                    ))}
                  </ul>
                )}
                {job.tags && (
                  <ul className={job.text || job.points ? "mt-4 flex flex-wrap gap-2" : "flex flex-wrap gap-2"}>
                    {job.tags.map((t) => (
                      <li key={t} className="rounded-full border border-ink/20 px-3 py-1 text-xs font-semibold">
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </motion.li>
        ))}
      </ol>

      <div className={`${container} mt-20 md:mt-28`}>
        <SectionLabel icon={GraduationCap}>Education &amp; certificates</SectionLabel>
      </div>
      <ul className="border-t border-line">
        {education.map((e) => (
          <motion.li key={e.title} {...rowAnim} className="border-b border-line">
            <div className={`${container} grid gap-3 py-7 md:grid-cols-2 md:items-center md:gap-x-10 md:gap-y-4 lg:grid-cols-[220px_1fr_1fr] lg:gap-10`}>
              {e.period ? <Period>{e.period}</Period> : <span className="hidden lg:block" aria-hidden />}
              <h3 className="font-display text-[30px] uppercase leading-[0.95] md:text-[40px]">{e.title}</h3>
              <div className="flex items-center justify-between gap-4">
                <p className="text-muted">
                  <span className="font-semibold text-ink/80">{e.place}</span> · {e.note}
                </p>
                {e.grade && (
                  <p className="shrink-0 text-right">
                    <span className="block font-display text-[40px] leading-none text-red md:text-[52px]">{e.grade}</span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted">CGPA</span>
                  </p>
                )}
              </div>
            </div>
          </motion.li>
        ))}
        {certifications.map((c) => {
          const inner = (
            <>
              {c.period ? <Period>{c.period}</Period> : <span className="hidden lg:block" aria-hidden />}
              <h3 className="flex items-start gap-3 font-display text-[30px] uppercase leading-[0.95] md:text-[40px]">
                <Award size={28} className="mt-1 shrink-0 text-red" aria-hidden />
                {c.title}
              </h3>
              <p className="flex items-center justify-between gap-4 text-muted">
                <span className="font-semibold text-ink/80">{c.place}</span>
                {c.link && (
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-ink transition-colors group-hover:text-red">
                    View certificate <ArrowUpRight size={16} aria-hidden />
                  </span>
                )}
              </p>
            </>
          );
          const row = `${container} grid gap-3 py-7 md:grid-cols-2 md:items-center md:gap-x-10 md:gap-y-4 lg:grid-cols-[220px_1fr_1fr] lg:gap-10`;
          return (
            <motion.li key={c.title} {...rowAnim} className="group border-b border-line transition-colors hover:bg-card">
              {c.link ? (
                <a href={c.link} target="_blank" rel="noopener noreferrer" className={row}>
                  {inner}
                </a>
              ) : (
                <div className={row}>{inner}</div>
              )}
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}
