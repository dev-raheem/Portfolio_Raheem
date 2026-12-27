import About from "@/components/site/about";
import Available from "@/components/site/available";
import Contact from "@/components/site/contact";
import Experience from "@/components/site/experience";
import Footer from "@/components/site/footer";
import Header from "@/components/site/header";
import Hero from "@/components/site/hero";
import SiteShell from "@/components/site/site-shell";
import Skills from "@/components/site/skills";
import Stats from "@/components/site/stats";
import Work from "@/components/site/work";
import { jsonLdScript, profileJsonLd } from "@/lib/seo";

export default function Home() {
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(profileJsonLd()) }} />
      <Header />
      <main>
        <Hero />
        <Stats />
        <About />
        <Skills />
        <Experience />
        <Work />
        <Available />
        <Contact />
      </main>
      <Footer />
    </SiteShell>
  );
}
