import { education, experience, identity, projects, skillRows } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

const id = (name: string) => `${SITE_URL}/#${name}`;

/** Every profile that belongs to Raheem: Google joins them to this site through "sameAs". */
export const sameAs = [
  identity.links.linkedin,
  identity.links.github,
  ...Object.values(identity.socials),
].filter(Boolean);

/**
 * schema.org graph for the home page: a ProfilePage about one Person (name, photo, job, place,
 * skills, profiles), plus the WebSite and F&R Studios. This is what lets Google show
 * "Raheem Khan" as a person, with his photo and social profiles, for searches on his name.
 */
export function profileJsonLd() {
  const current = experience[0];
  const currentSite = projects.find((p) => p.name === current.company)?.live;
  const skills = Array.from(new Set(skillRows.flat().map((s) => s.label)));
  const photo = `${SITE_URL}/about/raheem-khan.jpg`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": id("website"),
        url: `${SITE_URL}/`,
        name: identity.name,
        alternateName: ["RAHEEMKHAN", "raheemkhan.com"],
        inLanguage: "en-IN",
        publisher: { "@id": id("person") },
      },
      {
        "@type": "ProfilePage",
        "@id": id("profile"),
        url: `${SITE_URL}/`,
        name: `${identity.name} — ${identity.role}`,
        inLanguage: "en-IN",
        isPartOf: { "@id": id("website") },
        about: { "@id": id("person") },
        mainEntity: { "@id": id("person") },
        primaryImageOfPage: { "@id": id("photo") },
      },
      {
        "@type": "ImageObject",
        "@id": id("photo"),
        url: photo,
        contentUrl: photo,
        width: 1174,
        height: 1340,
        caption: identity.name,
        creditText: identity.name,
      },
      {
        "@type": "Person",
        "@id": id("person"),
        name: identity.name,
        givenName: "Raheem",
        familyName: "Khan",
        alternateName: ["RAHEEMKHAN", "raheemkhan04", "dev-raheem"],
        url: `${SITE_URL}/`,
        image: { "@id": id("photo") },
        jobTitle: identity.role,
        description: `${identity.name} is a full stack web developer in ${identity.locationLong}, building React, Next.js, TypeScript and FastAPI apps.`,
        email: `mailto:${identity.email}`,
        telephone: identity.phoneHref.replace("tel:", ""),
        address: {
          "@type": "PostalAddress",
          addressLocality: "Noida",
          addressRegion: "Uttar Pradesh",
          addressCountry: "IN",
        },
        nationality: { "@type": "Country", name: "India" },
        worksFor: { "@type": "Organization", name: current.company, ...(currentSite ? { url: currentSite } : {}) },
        alumniOf: Array.from(new Set(education.filter((e) => e.place.includes("University")).map((e) => e.place))).map((name) => ({
          "@type": "CollegeOrUniversity",
          name,
        })),
        knowsAbout: skills,
        knowsLanguage: ["English", "Hindi"],
        sameAs,
      },
      // the live websites he built
      ...projects
        .filter((p) => p.kind === "live" && p.live && !p.liveDown)
        .map((p) => ({
          "@type": "WebSite",
          name: p.name,
          url: p.live,
          description: p.description,
          creator: { "@id": id("person") },
        })),
      {
        "@type": "Organization",
        "@id": id("fr-studios"),
        name: "F&R Studios",
        url: identity.links.studio,
        founder: { "@id": id("person") },
      },
    ],
  };
}

/** JSON for a <script type="application/ld+json">, with "<" escaped so it can never close the tag. */
export const jsonLdScript = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
