/**
 * Single source of truth for all portfolio content.
 * Edit this file to update the site; components never hardcode content.
 */

export const identity = {
  name: "Raheem Khan",
  first: "RAHEEM",
  last: "KHAN",
  role: "Full Stack Web Developer",
  headline: "HI, I'M RAHEEM KHAN",
  location: "Noida, India",
  locationLong: "Noida, Uttar Pradesh, India",
  phone: "+91 81123 74100",
  phoneHref: "tel:+918112374100",
  whatsapp: "https://wa.me/918112374100",
  email: "raheemkhan458@gmail.com",
  /** drop the PDF at public/resume/Raheem-Khan-Resume.pdf */
  resume: "/resume/Raheem-Khan-Resume.pdf",
  links: {
    github: "https://github.com/dev-raheem",
    linkedin: "https://www.linkedin.com/in/raheemkhan458",
    studio: "https://fr-studios.raheemkhan458.workers.dev/",
  },
  /**
   * Social profiles. Each one shows in Contact and is listed as "sameAs" in the structured data,
   * which is how Google learns these accounts belong to the same Raheem Khan as this site.
   * Leave a value empty to hide it.
   */
  socials: {
    instagram: "https://www.instagram.com/raheemkhan04/",
    x: "https://x.com/Raheemkhan3995",
    facebook: "https://www.facebook.com/profile.php?id=100004229325059",
    youtube: "https://www.youtube.com/@raheemkhantech458",
  },
  /** X (Twitter) handle for link cards */
  xHandle: "@Raheemkhan3995",
  /** rotating word in the hero: "I'm a ___" */
  roles: ["BUILDER", "DESIGNER", "SHIPPER", "DEBUGGER"],
  /** red tape across the hero */
  tapeTech: ["TYPESCRIPT", "REACT", "NEXT.JS", "PYTHON", "FASTAPI", "MYSQL", "TAILWIND CSS", "ZOHO CRM"],
  /** black tape across the hero */
  tapeRoles: ["FULL STACK", "WEB APPS", "REST APIS", "CRM AUTOMATION"],
};

export const stats = [
  { value: 2.5, decimals: 1, suffix: "+", label: "Years as a full stack web developer" },
  { value: 10, decimals: 0, suffix: "+", label: "Web apps built" },
  { value: 9, decimals: 0, suffix: "", label: "Live websites shipped" },
];

export const about = {
  /** the big scroll-revealed statement; words inside [brackets] are highlighted red */
  statement:
    "I'm Raheem Khan — a full stack web developer who builds [fast, secure, business-ready] web apps in TypeScript, with React, Next.js and FastAPI, from the first screen to production.",
  columns: [
    "Right now I'm a Full Stack Developer at Terra Rex Energy in Noida, where I build the company's website and business tools in TypeScript with Next.js, FastAPI and MySQL — REST APIs, OTP sign-in, Zoho CRM lead sync and call-API integrations. I'm also a Senior Frontend Developer at WebLight IT Solutions.",
    "Most of what I build is TypeScript end to end. MCA (2024) from Veer Bahadur Singh Purvanchal University, Jaunpur, and co-founder of F&R Studios. I'm into AI-powered apps, SaaS, ERP and automation, and open to full-time, remote and freelance work.",
  ],
};

/* ---------------- Skills ---------------- */
/** `icon` is a simple-icons export name; omitted for skills without a brand mark */
export type Skill = { label: string; icon?: string };

export const skillRows: Skill[][] = [
  [
    { label: "React", icon: "siReact" },
    { label: "Next.js", icon: "siNextdotjs" },
    { label: "TypeScript", icon: "siTypescript" },
    { label: "JavaScript", icon: "siJavascript" },
    { label: "Python", icon: "siPython" },
    { label: "FastAPI", icon: "siFastapi" },
    { label: "Node.js", icon: "siNodedotjs" },
    { label: "Express", icon: "siExpress" },
    { label: "MySQL", icon: "siMysql" },
    { label: "MongoDB", icon: "siMongodb" },
  ],
  [
    { label: "Tailwind", icon: "siTailwindcss" },
    { label: "Zoho CRM", icon: "siZoho" },
    { label: "Supabase", icon: "siSupabase" },
    { label: "HTML5", icon: "siHtml5" },
    { label: "CSS", icon: "siCss" },
    { label: "Redux", icon: "siRedux" },
    { label: "Framer Motion", icon: "siFramer" },
    { label: "Git", icon: "siGit" },
    { label: "Postman", icon: "siPostman" },
    { label: "Vercel", icon: "siVercel" },
    { label: "REST APIs" },
    { label: "OTP Auth" },
  ],
];

export const skillCards = [
  {
    icon: "layout",
    title: "Frontend",
    text: "TypeScript-first React and Next.js interfaces: responsive, accessible and pixel-perfect with Tailwind CSS.",
  },
  {
    icon: "server",
    title: "Backend & APIs",
    text: "Python FastAPI and TypeScript Node.js REST APIs on MySQL and MongoDB, with OTP and JWT authentication.",
  },
  {
    icon: "workflow",
    title: "CRM & Automation",
    text: "Zoho CRM customisation, custom modules, lead management, workflow automation and call-API integrations.",
  },
  {
    icon: "gauge",
    title: "Performance & Security",
    text: "Fast, secure and scalable apps: lazy loading, code splitting, optimised assets and hardened APIs.",
  },
] as const;

/* ---------------- Experience (as on LinkedIn) ---------------- */
export type Job = {
  period: string;
  role: string;
  company: string;
  /** location */
  meta: string;
  text?: string;
  points?: string[];
  tags?: string[];
};

export const experience: Job[] = [
  {
    period: "Jun 2026 — Now",
    role: "Full Stack Developer",
    company: "Terra Rex Energy",
    meta: "Noida, U.P.",
    points: [
      "Built and maintain the company's production website with Next.js, React, FastAPI and MySQL.",
      "Designed REST APIs for frontend–backend communication, plus secure OTP sign-in and user verification.",
      "Integrated Zoho CRM APIs for lead management, customer data sync and workflow automation, and a call API for customer communication.",
      "Responsive UIs in React, TypeScript and Tailwind CSS; tuned performance, security and scalability, with Git/GitHub for team work.",
    ],
    tags: ["TypeScript", "Next.js", "FastAPI", "MySQL", "Zoho CRM", "OTP Auth"],
  },
  {
    period: "Feb 2026 — Now",
    role: "Senior Frontend Developer",
    company: "WebLight IT Solutions",
    meta: "Bengaluru, Karnataka",
    text: "Built reusable, accessible React component libraries that sped up feature work across projects. Improved web performance with lazy loading, code splitting and asset optimisation, and enforced standards through code reviews.",
    tags: ["TypeScript", "React.js", "Performance", "Code review"],
  },
  {
    period: "Feb 2026 — May 2026",
    role: "Frontend Developer",
    company: "UptoSkills",
    meta: "New Delhi",
    text: "Delivered pixel-perfect, responsive UIs from Figma with React and Tailwind CSS and fixed cross-browser issues. Mentored junior developers on component architecture, semantic HTML and WCAG accessibility.",
    tags: ["TypeScript", "React.js", "Tailwind CSS", "Accessibility"],
  },
  {
    period: "Dec 2025 — May 2026",
    role: "MERN Stack Developer",
    company: "Aigetai Private Limited",
    meta: "Patna, Bihar",
    text: "Built full-stack features with MongoDB, Express, React and Node; reshaped API responses to cut latency by ~25%. Designed validated REST APIs and used Redux to cut redundant server calls by 30%.",
    tags: ["TypeScript", "MERN", "Redux", "REST APIs"],
  },
  {
    period: "Aug 2024 — Oct 2025",
    role: "Full Stack Developer",
    company: "Masai",
    meta: "Bengaluru, Karnataka",
    text: "Engineered 10+ end-to-end MERN applications with JWT/bcrypt authentication, CRUD workflows and automated Vercel/Netlify deployments. Solved 100+ DSA problems.",
    tags: ["MERN", "JWT", "DSA"],
  },
  {
    period: "Aug 2022 — Jul 2024",
    role: "Web Development",
    company: "Veer Bahadur Singh Purvanchal University",
    meta: "Jaunpur, U.P.",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    period: "Dec 2020 — Jul 2022",
    role: "Rural Carrier Associate",
    company: "Unilever",
    meta: "Jaunpur, U.P.",
  },
];

export const education: { period?: string; title: string; place: string; note: string; grade?: string }[] = [
  {
    period: "Aug 2022 — Aug 2024",
    title: "Master of Computer Applications",
    place: "Veer Bahadur Singh Purvanchal University",
    note: "MCA — Computer Software Engineering · First Division",
    grade: "8.18",
  },
  {
    period: "Jul 2019 — Jul 2022",
    title: "Bachelor of Science",
    place: "Veer Bahadur Singh Purvanchal University",
    note: "Mathematics & Computer Science",
    grade: "7.4",
  },
  {
    period: "2017 — 2019",
    title: "Intermediate",
    place: "St Joseph Senior Secondary School",
    note: "PCM",
    grade: "6.1",
  },
  {
    period: "Apr 2016 — May 2017",
    title: "High School",
    place: "Blossoms School",
    note: "India",
    grade: "9.4",
  },
];

export const certifications: { period?: string; title: string; place: string; link?: string }[] = [
  {
    period: "Feb 2026",
    title: "Certified Web Professional — Web Developer",
    place: "UptoSkills",
    link: "https://drive.google.com/file/d/1GXMmXr1BS13Axq-EQDzAdPGLhTtD7yWi/view?usp=sharing",
  },
  {
    period: "Jan 2025",
    title: "Software Engineering Job Simulation",
    place: "Accenture Nordics · Forage",
    link: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/xhih9yFWsf6AYfngd/HNpZwZcuYwona2d8Y_xhih9yFWsf6AYfngd_xenftrRCHCf37dGj3_1736235821660_completion_certificate.pdf",
  },
  {
    title: "MERN Stack",
    place: "Certification",
  },
];

/* ---------------- Projects ---------------- */
export type Project = {
  id: string;
  name: string;
  /** "live": shown in the fly-through with a live preview */
  kind: "live" | "code";
  type: string; // e.g. "Business website"
  place?: string;
  description: string;
  built: string[];
  stack: string[];
  /** live URL; personal demos whose hosting is paused carry `liveDown` and get no live button */
  live?: string;
  liveDown?: boolean;
  /** GitHub repo */
  github?: string;
  /** homepage screenshot in /public/work */
  image?: string;
  /** full-page screenshot that scrolls inside the live preview */
  preview?: string;
  color: string;
};

export const projects: Project[] = [
  {
    id: "terra-rex-energy",
    name: "Terra Rex Energy",
    kind: "live",
    type: "Company website",
    place: "Jaunpur, U.P.",
    description:
      "Production website for a rooftop solar company: a solar savings calculator with the PM Surya Ghar subsidy built in, plans with EMI pricing, OTP sign-in, a channel-partner portal and an admin console, with customers checked against Zoho CRM.",
    built: [
      "Savings calculator: pincode, monthly bill and unit rate in; system size, roof area, monthly savings, subsidy, net cost and payback out",
      "REST API routes in Next.js on Supabase, with OTP sign-in for customers, channel partners and Surya Mitras",
      "Zoho CRM lookup and customer verification, plus a channel-partner portal for submitting leads",
      "Admin console for customers, sales, channel partners, complaints, documents and a loyalty programme, behind JWT sign-in",
      "Solar plans with EMI pricing, an 'Earn With Us' referral page, and home, commercial and solar-plant pages",
    ],
    stack: ["Next.js", "React", "JavaScript", "Supabase", "Zoho CRM", "Tailwind CSS", "Resend"],
    live: "https://www.terrarexenergy.com/",
    github: "https://github.com/Terrarex2712/TerraRex",
    image: "/work/terra-rex-energy.jpg",
    preview: "/work/terra-rex-energy-full.jpg",
    color: "#FF9F1C",
  },
  {
    id: "jaunpur-no1",
    name: "Jaunpur No.1",
    kind: "live",
    type: "Civic platform",
    place: "Jaunpur, U.P.",
    description:
      "A bilingual Hindi–English platform for a youth initiative where young people apply to become village and ward leaders, volunteers sign up, and the public votes for local cricket-league teams.",
    built: [
      "Five-step 'Become a Leader' application with mobile OTP check, on-device autosave and a tracking number",
      "Jaunpur Premier League voting with team search, constituency filter and a Top 5 per Vidhan Sabha leaderboard",
      "UP Board toppers page, volunteer form with assembly/block/ward dropdowns, events and media galleries",
      "Hindi and English side by side, with a bilingual registration popup",
      "A 20+ screen admin panel for entries, volunteers, votes, donations, events and media, with QR event passes scanned at the gate",
    ],
    stack: ["TypeScript", "Next.js", "React", "Prisma", "Supabase", "Tailwind CSS"],
    live: "https://jaunpurno1.com/",
    github: "https://github.com/Terrarex2712/landingpage",
    image: "/work/jaunpur-no1.jpg",
    preview: "/work/jaunpur-no1-full.jpg",
    color: "#FF5D8F",
  },
  {
    id: "aaranyak-foundation",
    name: "Aaranyak Foundation",
    kind: "live",
    type: "NGO website",
    place: "Varanasi, U.P.",
    description:
      "Website for a Varanasi environmental NGO backed by students of BHU and MGKVP: campaign pages for tree plantation and stubble-burning prevention, team, volunteering and donations.",
    built: [
      "Campaign pages for the '5,000+ Tree Plantation Drive' and stubble-burning prevention",
      "Team section, volunteer sign-up and a donation modal, with the contact form emailed through Resend",
      "Field-notes blog",
      "Animated hero slideshow and a scrolling marquee of focus areas",
    ],
    stack: ["TypeScript", "Next.js", "React", "Tailwind CSS", "GSAP", "Resend"],
    live: "https://www.aaranyakfoundation.org/",
    github: "https://github.com/foundationaaranyak-beep/aaranyak-foundation",
    image: "/work/aaranyak-foundation.jpg",
    preview: "/work/aaranyak-foundation-full.jpg",
    color: "#2FBF71",
  },
  {
    id: "shandilya-consulting-house",
    name: "Shandilya Consulting House",
    kind: "live",
    type: "Business website",
    place: "Prayagraj, U.P.",
    description:
      "Website for a Prayagraj consulting firm that explains its six practices — management, political, governance, PR, advertising and events — and its three-phase way of working.",
    built: [
      "Six practice areas, each with its own page and core services",
      "'Our Approach' diagram of three phases joined by a continuous-improvement loop",
      "Insights page with category filters and article previews",
      "Sticky nav with an Expertise dropdown, and schema.org ProfessionalService markup",
      "A native Android app (Kotlin, Jetpack Compose) on the same content, sending enquiries to the website's API",
    ],
    stack: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Framer Motion", "Kotlin"],
    live: "https://www.shandilyaconsultinghouse.com/",
    github: "https://github.com/raheemkhan3995-byte/usasah-consulting-group",
    image: "/work/shandilya-consulting-house.jpg",
    preview: "/work/shandilya-consulting-house-full.jpg",
    color: "#C9A227",
  },
  {
    id: "fr-studios",
    name: "F&R Studios",
    kind: "live",
    type: "Studio website",
    place: "Jaunpur, U.P.",
    description:
      "Website for F&R Studios, the two-founder web studio I co-founded in Jaunpur: portfolio, services, pricing, industries and blog, in English and hand-written Hindi, built to rank and to turn visitors into WhatsApp leads.",
    built: [
      "English at / and a Hindi version at /hi, each with its own html lang, hreflang and share images",
      "Every page prerendered with Next.js 16 Cache Components and served from Cloudflare Workers via OpenNext",
      "Contact form as a Server Action: Zod validation, honeypot, time trap, per-IP rate limit and Resend email",
      "SEO built in: JSON-LD schema, title and description limits checked in dev, sitemap and IndexNow, light and dark themes",
    ],
    stack: ["TypeScript", "Next.js 16", "React", "Tailwind CSS", "MDX", "Cloudflare Workers"],
    live: "https://fr-studios.raheemkhan458.workers.dev/",
    github: "https://github.com/dev-raheem/fr-studios",
    image: "/work/fr-studios.jpg",
    preview: "/work/fr-studios-full.jpg",
    color: "#F29B21",
  },
  {
    id: "clearview-lenses",
    name: "ClearView Lenses",
    kind: "live",
    type: "E-commerce store",
    place: "Lucknow, U.P.",
    description:
      "Online store for prescription spectacle lenses: a lens configurator with live pricing, prescriptions checked by an optician before lenses are made, Razorpay or cash on delivery, and an admin panel with five staff roles.",
    built: [
      "Lens catalogue with filters and a configurator: picking index and coating updates the price live, with a shareable link",
      "5-step lens finder that recommends up to three lenses, and prescription upload, typing or reuse of a saved one",
      "Checkout with saved addresses, a PIN check and coupons; Razorpay payments verified by signature and API, with de-duplicated webhooks",
      "Admin panel for orders, payments, a prescription queue, products, coupons and CSV reports, with 5 least-privilege staff roles and an audit log",
      "Prescriptions in private storage behind 60-second signed URLs; prices and totals always recalculated on the server",
    ],
    stack: ["TypeScript", "Next.js 16", "Prisma", "PostgreSQL", "Better Auth", "Razorpay", "Tailwind CSS"],
    live: "https://clearview-lenses.vercel.app/",
    github: "https://github.com/dev-raheem/clearview-lenses",
    image: "/work/clearview-lenses.jpg",
    preview: "/work/clearview-lenses-full.jpg",
    color: "#B08D57",
  },
  {
    id: "mba-cake-wale",
    name: "MBA Cake Wale",
    kind: "live",
    type: "Bakery website",
    place: "Jaunpur, U.P.",
    description:
      "Website for a Jaunpur bakery: cakes, pastries, cookies and namkeens with a cart and checkout that send the whole order to the bakery on WhatsApp, plus outlets and free home delivery in the city.",
    built: [
      "Every product drawn as a hand-coded SVG illustration, its cake type, colours and toppings set from data, so no photos are needed",
      "Product options for weight, quantity and a message on the cake, with the cart saved in the browser",
      "Validated checkout for home delivery or outlet pickup with date and time, which opens WhatsApp with the full order",
      "Category shop, bestsellers, three collections, a first-birthday offer and outlet pages with maps",
    ],
    stack: ["TypeScript", "Next.js 16", "React", "Tailwind CSS", "Cloudflare Workers"],
    live: "https://mba-cake-wale.raheemkhan458.workers.dev/",
    github: "https://github.com/dev-raheem/mba-cake-wale",
    image: "/work/mba-cake-wale.jpg",
    preview: "/work/mba-cake-wale-full.jpg",
    color: "#7B4A2E",
  },
  {
    id: "akarshit-music",
    name: "Akarshit Music",
    kind: "live",
    type: "Artist website",
    place: "Delhi-NCR",
    description:
      "One-page booking site for Akarshit Kesarwani, a live singer with 750+ shows, built to turn visitors into WhatsApp booking enquiries for weddings, corporate events, private parties and concerts.",
    built: [
      "Cinematic black-and-gold page with Motion animations, an event ticker and a count-up of live shows",
      "Reels that play right on the page, a performance rail and a photo gallery with a viewer",
      "Event types (weddings, destination weddings, corporate, private parties, concerts), each leading to a booking",
      "Booking form that opens WhatsApp with the name, event type, date and location already filled in",
    ],
    stack: ["TypeScript", "Next.js 16", "React", "Tailwind CSS", "Motion", "Cloudflare Workers"],
    live: "https://akarshit-music.raheemkhan458.workers.dev/",
    github: "https://github.com/dev-raheem/akarshit-music",
    image: "/work/akarshit-music.jpg",
    preview: "/work/akarshit-music-full.jpg",
    color: "#1C1A17",
  },
  {
    id: "clearview-optics",
    name: "ClearView Optics",
    kind: "live",
    type: "Partnership website",
    description:
      "Single-page site that pitches an in-hospital optical unit to hospitals: display layouts, products and pricing, value to the hospital, delivery commitment, a revenue calculator and a partnership enquiry form.",
    built: [
      "Revenue calculator so a hospital can estimate its share from the optical unit",
      "Display-design, product and pricing sections, delivery commitment and an FAQ",
      "Partnership enquiry form handled by a Cloudflare Worker and stored in a D1 database",
      "Password-protected admin page to read the enquiries",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Cloudflare Workers", "Cloudflare D1"],
    live: "https://clearview-optics.raheemkhan458.workers.dev/",
    github: "https://github.com/dev-raheem/clearview-optics",
    image: "/work/clearview-optics.jpg",
    preview: "/work/clearview-optics-full.jpg",
    color: "#1E3A8A",
  },
];

export const availability = [
  "OPEN TO FULL-TIME",
  "REMOTE",
  "FREELANCE",
  "FULL STACK",
  "LET'S TALK",
];

export const nav = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
] as const;

export const footerTags = ["TYPESCRIPT", "REACT", "NEXT.JS", "FASTAPI"];
