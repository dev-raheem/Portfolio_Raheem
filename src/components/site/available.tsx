import { Asterisk } from "lucide-react";
import { availability } from "@/lib/content";
import { Marquee } from "./ui";

/** Two crossing tapes announcing availability. */
export default function Available() {
  return (
    <section aria-label={availability.join(", ")} className="relative z-10 overflow-hidden bg-paper py-20 md:py-28">
      <div aria-hidden className="relative h-[150px] md:h-[200px]">
        <div className="absolute left-[-10vw] top-1/2 w-[120vw] -translate-y-1/2 rotate-[3deg] bg-ink py-3 text-paper md:py-4">
          <Marquee duration={40} reverse repeat={3}>
            {availability.map((t) => (
              <span key={t} className="flex items-center">
                <span className="text-outline-inverse px-6 font-display text-[44px] uppercase leading-none md:text-[64px]">
                  {t}
                </span>
                <Asterisk size={30} strokeWidth={2.4} />
              </span>
            ))}
          </Marquee>
        </div>
        <div className="absolute left-[-10vw] top-1/2 w-[120vw] -translate-y-1/2 -rotate-[3deg] bg-red py-3 text-on-red shadow-[0_20px_40px_-15px_rgba(0,0,0,0.4)] md:py-4">
          <Marquee duration={32} repeat={3}>
            {availability.map((t) => (
              <span key={t} className="flex items-center">
                <span className="px-6 font-display text-[44px] uppercase leading-none md:text-[64px]">{t}</span>
                <Asterisk size={30} strokeWidth={2.4} />
              </span>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
