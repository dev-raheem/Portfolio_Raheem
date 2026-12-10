import { Code2, Gauge, LayoutTemplate, Server, Workflow, Asterisk } from "lucide-react";
import {
  siBootstrap,
  siCss,
  siExpress,
  siFastapi,
  siFramer,
  siGit,
  siHtml5,
  siJavascript,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPostman,
  siPython,
  siReact,
  siRedux,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  siZoho,
  type SimpleIcon,
} from "simple-icons";
import { skillCards, skillRows, type Skill } from "@/lib/content";
import { cn } from "@/lib/utils";
import { container, Marquee, SectionLabel, SectionTitle } from "./ui";

const ICONS: Record<string, SimpleIcon> = {
  siBootstrap,
  siCss,
  siExpress,
  siFastapi,
  siFramer,
  siGit,
  siHtml5,
  siJavascript,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPostman,
  siPython,
  siReact,
  siRedux,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  siZoho,
};

const CARD_ICONS = {
  layout: LayoutTemplate,
  server: Server,
  gauge: Gauge,
  workflow: Workflow,
} as const;

/** Near-black brand colours (Next.js, Express, Vercel) follow the text colour so they show in dark mode. */
function brandColor(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum < 0.12 ? "currentColor" : `#${hex}`;
}

function SkillItem({ skill, outline }: { skill: Skill; outline: boolean }) {
  const icon = skill.icon ? ICONS[skill.icon] : undefined;
  return (
    <span className="flex items-center gap-4 px-6 md:gap-5 md:px-9">
      {icon ? (
        <svg
          viewBox="0 0 24 24"
          className="h-9 w-9 shrink-0 md:h-12 md:w-12"
          fill={brandColor(icon.hex)}
          aria-hidden
        >
          <path d={icon.path} />
        </svg>
      ) : (
        <Asterisk className="h-9 w-9 shrink-0 text-red md:h-12 md:w-12" strokeWidth={2.4} aria-hidden />
      )}
      <span
        className={cn(
          "whitespace-nowrap font-display text-[56px] uppercase leading-none md:text-[88px]",
          outline && "text-outline"
        )}
      >
        {skill.label}
      </span>
    </span>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative z-10 bg-paper py-24 md:py-36">
      <div className={container}>
        <SectionLabel icon={Code2}>My skills</SectionLabel>
        <SectionTitle>What I build with</SectionTitle>
      </div>

      <div className="pause-on-hover mt-12 border-y border-line md:mt-16">
        <ul className="sr-only">
          {skillRows.flat().map((s) => (
            <li key={s.label}>{s.label}</li>
          ))}
        </ul>
        {skillRows.map((row, i) => (
          <Marquee
            key={i}
            duration={i === 0 ? 40 : 46}
            reverse={i === 1}
            className={cn("py-4 md:py-5", i === 0 && "border-b border-line")}
          >
            {row.map((s) => (
              <SkillItem key={s.label} skill={s} outline={i === 1} />
            ))}
          </Marquee>
        ))}
      </div>

      <div className={cn(container, "mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 md:mt-24")}>
        {skillCards.map((c) => {
          const Icon = CARD_ICONS[c.icon];
          return (
            <article
              key={c.title}
              className="group rounded-3xl border border-line bg-card p-7 transition-transform duration-300 hover:-translate-y-1.5"
            >
              <Icon size={30} className="text-red" strokeWidth={2.2} aria-hidden />
              <h3 className="mt-12 font-display text-[34px] uppercase leading-[0.95]">{c.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{c.text}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
