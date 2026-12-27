import { ArrowUpRight } from "lucide-react";
import { siFacebook, siGithub, siInstagram, siWhatsapp, siX, siYoutube } from "simple-icons";
import { identity } from "@/lib/content";
import { cn } from "@/lib/utils";

/** LinkedIn's mark (simple-icons no longer ships it). */
const LINKEDIN_PATH =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";

type Social = { key: string; label: string; url: string; handle: string; brand: string; path: string };

function handleOf(url: string) {
  const u = new URL(url);
  if (u.pathname.includes("profile.php")) return identity.name; // Facebook profile without a username
  const last = u.pathname.split("/").filter(Boolean).pop() ?? "";
  if (last.startsWith("@") || /linkedin|github/.test(u.hostname)) return last;
  return `@${last}`;
}

const all: Omit<Social, "handle">[] = [
  {
    key: "instagram",
    label: "Instagram",
    url: identity.socials.instagram,
    brand: "linear-gradient(45deg,#F58529,#DD2A7B 45%,#8134AF 75%,#515BD4)",
    path: siInstagram.path,
  },
  { key: "youtube", label: "YouTube", url: identity.socials.youtube, brand: `#${siYoutube.hex}`, path: siYoutube.path },
  { key: "x", label: "X", url: identity.socials.x, brand: "#000000", path: siX.path },
  { key: "facebook", label: "Facebook", url: identity.socials.facebook, brand: `#${siFacebook.hex}`, path: siFacebook.path },
  { key: "linkedin", label: "LinkedIn", url: identity.links.linkedin, brand: "#0A66C2", path: LINKEDIN_PATH },
  { key: "github", label: "GitHub", url: identity.links.github, brand: "#24292F", path: siGithub.path },
];

/** Every social profile with a URL, in display order. */
export const socials: Social[] = all.filter((s) => s.url).map((s) => ({ ...s, handle: handleOf(s.url) }));

const whatsapp: Social = {
  key: "whatsapp",
  label: "WhatsApp",
  url: identity.whatsapp,
  handle: identity.phone,
  brand: `#${siWhatsapp.hex}`,
  path: siWhatsapp.path,
};

function Glyph({ path, size = 18 }: { path: string; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden>
      <path d={path} />
    </svg>
  );
}

const external = { target: "_blank", rel: "me noopener noreferrer" } as const;

/** Contact: a card per profile; the brand colour floods the card on hover. */
export function SocialGrid({ className }: { className?: string }) {
  return (
    <div className={className}>
      <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-muted">Follow me</p>
      <ul className="grid grid-cols-2 gap-2.5 sm:gap-3">
        {socials.map((s) => (
          <li key={s.key}>
            <a
              href={s.url}
              {...external}
              aria-label={`${s.label}: ${s.handle}`}
              style={{ "--brand": s.brand } as React.CSSProperties}
              className="group relative isolate flex items-center gap-2.5 overflow-hidden rounded-2xl border border-line bg-card p-2.5 transition-transform duration-300 hover:-translate-y-1 sm:gap-3 sm:p-3"
            >
              <span
                aria-hidden
                className="absolute inset-0 -z-10 origin-bottom scale-y-0 transition-transform duration-300 ease-out [background:var(--brand)] group-hover:scale-y-100 motion-reduce:transition-none"
              />
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white sm:h-10 sm:w-10 transition-colors duration-300 [background:var(--brand)] group-hover:bg-white/20">
                <Glyph path={s.path} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold transition-colors duration-300 group-hover:text-white">{s.label}</span>
                <span className="block truncate text-[11px] text-muted transition-colors duration-300 group-hover:text-white/80 sm:text-xs">
                  {s.handle}
                </span>
              </span>
              <ArrowUpRight
                size={16}
                aria-hidden
                className="hidden shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white sm:block"
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A row of round icon links; "paper" for light sections, "deep" for the footer. */
export function SocialIcons({
  tone = "paper",
  withWhatsapp = false,
  className,
}: {
  tone?: "paper" | "deep";
  withWhatsapp?: boolean;
  className?: string;
}) {
  const list = withWhatsapp ? [whatsapp, ...socials] : socials;
  return (
    <ul className={cn("flex flex-wrap items-center gap-2", className)}>
      {list.map((s) => (
        <li key={s.key}>
          <a
            href={s.url}
            {...external}
            aria-label={`${s.label}: ${s.handle}`}
            title={`${s.label} · ${s.handle}`}
            style={{ "--brand": s.brand } as React.CSSProperties}
            className={cn(
              "flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:text-white hover:[background:var(--brand)]",
              tone === "paper" ? "border-ink/20 text-ink" : "border-on-deep/20 text-on-deep"
            )}
          >
            <Glyph path={s.path} size={17} />
          </a>
        </li>
      ))}
    </ul>
  );
}
