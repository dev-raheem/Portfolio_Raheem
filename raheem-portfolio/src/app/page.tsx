import dynamic from "next/dynamic";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import CosmosEngine from "@/components/cosmos/cosmos-engine";
import EventHorizonFooter from "@/components/sections/event-horizon-footer";

/* Below-the-fold and canvas-heavy systems are code-split. */
const Starfield = dynamic(() => import("@/components/cosmos/starfield"));
const SingularityCursor = dynamic(
  () => import("@/components/cosmos/singularity-cursor")
);
const PhaseHud = dynamic(() => import("@/components/cosmos/phase-hud"));
const Education = dynamic(
  () => import("@/components/sections/education")
);
const SkillConstellation = dynamic(
  () => import("@/components/sections/skill-constellation")
);
const TimelineSupernova = dynamic(
  () => import("@/components/sections/timeline-supernova")
);
const ProjectGalaxies = dynamic(
  () => import("@/components/sections/project-galaxies")
);
const RelicVault = dynamic(() => import("@/components/sections/relic-vault"));
const SignalTerminal = dynamic(
  () => import("@/components/sections/signal-terminal")
);

export default function Home() {
  return (
    <>
      {/* invisible machinery */}
      <CosmosEngine />
      <Starfield />
      <SingularityCursor />
      <PhaseHud />

      <main className="relative z-10">
        <Hero />
        <About />
        <Education />
        <SkillConstellation />
        <TimelineSupernova />
        <ProjectGalaxies />
        <RelicVault />
        <SignalTerminal />
      </main>

      <EventHorizonFooter />
    </>
  );
}
