"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useRef } from "react";
import { footerTags, identity } from "@/lib/content";
import { scrollToId } from "@/lib/scroll";
import { cn } from "@/lib/utils";
import { SocialIcons } from "./socials";

const LETTERS = (identity.first + identity.last).split("");

/**
 * The letters of the name drop into the footer as physics bodies (Matter.js).
 * Grab and throw them with the mouse or a finger. With reduced motion they
 * simply sit in a row.
 */
function PhysicsLetters() {
  const boxRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cleanup = () => {};
    let started = false;

    const start = async () => {
      started = true;
      const Matter = (await import("matter-js")).default;
      const { Engine, Runner, Bodies, Body, Composite, Mouse, MouseConstraint, Query, Events } = Matter;

      const W = box.clientWidth;
      const H = box.clientHeight;
      const engine = Engine.create({ gravity: { x: 0, y: 1.1 } });
      const wall = { isStatic: true, render: { visible: false } };
      const T = 200;
      Composite.add(engine.world, [
        Bodies.rectangle(W / 2, H + T / 2, W * 3, T, wall), // floor
        Bodies.rectangle(-T / 2, H / 2, T, H * 6, wall), // left
        Bodies.rectangle(W + T / 2, H / 2, T, H * 6, wall), // right
        Bodies.rectangle(W / 2, -H * 2 - T / 2, W * 3, T, wall), // ceiling, far above
      ]);

      const items = itemRefs.current.filter(Boolean) as HTMLSpanElement[];
      const bodies = items.map((el, i) => {
        const w = el.offsetWidth;
        const h = el.offsetHeight;
        const isTag = el.dataset.tag === "1";
        const x = Math.min(W - w / 2, Math.max(w / 2, (W / (items.length + 1)) * (i + 1) + (Math.random() - 0.5) * 60));
        const y = -h - i * 70 - Math.random() * 120;
        const body = Bodies.rectangle(x, y, w, h, {
          restitution: 0.35,
          friction: 0.4,
          frictionAir: 0.012,
          chamfer: { radius: isTag ? h / 2 : 6 },
        });
        Body.setAngle(body, (Math.random() - 0.5) * 0.8);
        el.style.visibility = "visible";
        return { el, body, w, h };
      });
      Composite.add(engine.world, bodies.map((b) => b.body));

      const mouse = Mouse.create(box);
      const drag = MouseConstraint.create(engine, {
        mouse,
        constraint: { stiffness: 0.2, render: { visible: false } },
      });
      Composite.add(engine.world, drag);

      // Matter grabs every wheel and touch event, which would block page scrolling.
      // Keep the wheel free, and only take over a touch that starts on a letter.
      const m = mouse as unknown as Record<string, EventListener>;
      box.removeEventListener("wheel", m.mousewheel);
      box.removeEventListener("touchstart", m.mousedown);
      box.removeEventListener("touchmove", m.mousemove);
      const onTouchStart = (e: TouchEvent) => {
        const r = box.getBoundingClientRect();
        const t = e.changedTouches[0];
        const hit = Query.point(bodies.map((b) => b.body), { x: t.clientX - r.left, y: t.clientY - r.top });
        if (hit.length) m.mousedown(e);
      };
      const onTouchMove = (e: TouchEvent) => {
        if (drag.body) m.mousemove(e);
      };
      box.addEventListener("touchstart", onTouchStart, { passive: false });
      box.addEventListener("touchmove", onTouchMove, { passive: false });

      Events.on(engine, "afterUpdate", () => {
        for (const { el, body, w, h } of bodies) {
          el.style.transform = `translate(${body.position.x - w / 2}px, ${body.position.y - h / 2}px) rotate(${body.angle}rad)`;
        }
      });

      const runner = Runner.create();
      Runner.run(runner, engine);

      cleanup = () => {
        Runner.stop(runner);
        Events.off(engine, "afterUpdate");
        Mouse.clearSourceEvents(mouse);
        box.removeEventListener("touchstart", onTouchStart);
        box.removeEventListener("touchmove", onTouchMove);
        for (const ev of ["mousemove", "mousedown", "mouseup", "touchend"]) {
          box.removeEventListener(ev, m[ev === "touchend" ? "mouseup" : ev]);
        }
        Composite.clear(engine.world, false);
        Engine.clear(engine);
      };
    };

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started) {
          start();
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(box);
    return () => {
      io.disconnect();
      cleanup();
    };
  }, []);

  return (
    <div
      ref={boxRef}
      className="relative h-[380px] cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing md:h-[520px]"
    >
      {/* static fallback layout (reduced motion, or before the drop) */}
      <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-center gap-x-1 motion-safe:hidden">
        {LETTERS.map((l, i) => (
          <span key={i} className={cn("font-display text-[18vw] leading-none md:text-[150px]", i < identity.first.length ? "text-on-deep" : "text-red")}>
            {l}
          </span>
        ))}
      </div>
      <div className="motion-reduce:hidden">
        {LETTERS.map((l, i) => (
          <span
            key={`l-${i}`}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
            style={{ visibility: "hidden" }}
            className={cn(
              "absolute left-0 top-0 block px-1 font-display text-[22vw] leading-none will-change-transform sm:text-[16vw] md:text-[170px]",
              i < identity.first.length ? "text-on-deep" : "text-red"
            )}
          >
            {l}
          </span>
        ))}
        {footerTags.map((t, i) => (
          <span
            key={`t-${t}`}
            data-tag="1"
            ref={(el) => {
              itemRefs.current[LETTERS.length + i] = el;
            }}
            style={{ visibility: "hidden" }}
            className="absolute left-0 top-0 block whitespace-nowrap rounded-full bg-red px-6 py-3 font-display text-[22px] uppercase leading-none text-on-red will-change-transform md:px-8 md:py-4 md:text-[30px]"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden rounded-t-[32px] bg-deep text-on-deep md:rounded-t-[48px]">
      <p className="pt-10 text-center text-[11px] font-bold uppercase tracking-[0.35em] text-on-deep/50 md:pt-14">
        <span className="motion-safe:inline motion-reduce:hidden">Grab &amp; throw the letters</span>
        <span className="motion-safe:hidden">{identity.name}</span>
      </p>
      <PhysicsLetters />
      <div className="border-t border-on-deep/10">
        <SocialIcons tone="deep" withWhatsapp className="justify-center px-4 pt-6" />
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-on-deep/60 sm:flex-row md:px-14">
          <p>© {new Date().getFullYear()} {identity.name} · Built with Next.js, Framer Motion &amp; Matter.js</p>
          <button
            type="button"
            onClick={() => scrollToId("top")}
            className="inline-flex items-center gap-2 rounded-full border border-on-deep/20 px-4 py-2 text-on-deep transition-colors hover:bg-on-deep hover:text-deep"
          >
            Back to top <ArrowUp size={15} aria-hidden />
          </button>
        </div>
      </div>
    </footer>
  );
}
