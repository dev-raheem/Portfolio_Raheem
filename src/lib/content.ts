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
    linkedin: "https://linkedin.com/in/raheemkhan458",
    studio: "https://fr-studios.raheemkhan458.workers.dev/",
  },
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
  { value: 5, decimals: 0, suffix: "", label: "Live websites shipped" },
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
  /** "live": shown in the fly-through with a live preview; "code": shown in the GitHub section */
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
    id: "jaunpur-services",
    name: "Jaunpur Services",
    kind: "code",
    type: "Marketplace",
    description:
      "A hyperlocal services marketplace for Jaunpur, launching with beauty and grooming: customers find providers, book a slot, or post a requirement and compare quotes.",
    built: [
      "Search with filters, public business profiles and a booking wizard",
      "Post-a-requirement flow with quote comparison",
      "9-step provider onboarding, a provider dashboard and a customer account area",
      "Admin control system with roles, on Supabase Postgres, Auth, Storage and Realtime",
    ],
    stack: ["TypeScript", "Next.js 16", "Tailwind CSS", "Supabase"],
    live: "https://jaunpur-home-beauty.vercel.app",
    liveDown: true,
    github: "https://github.com/dev-raheem/beauty",
    color: "#FF5D8F",
  },
  {
    id: "terrascore",
    name: "TerraScore",
    kind: "code",
    type: "HR portal",
    description:
      "Employee performance, recognition and growth portal: attendance, tasks, KPIs, leaderboards, badges and quizzes, with an admin console that tracks field staff live on a map.",
    built: [
      "Attendance, tasks, KPI and performance pages for every employee",
      "Leaderboard, badges, Employee of the Month and learning quizzes",
      "Admin console for employees, offices and attendance corrections, with live tracking on a Leaflet map",
      "Supabase sign-up with admin approval and a forced password change",
    ],
    stack: ["TypeScript", "Next.js", "Supabase", "Leaflet"],
    live: "https://terrascore-gamma.vercel.app",
    liveDown: true,
    github: "https://github.com/dev-raheem/TerraScore",
    color: "#2FBF71",
  },
  {
    id: "salon",
    name: "SalonPro",
    kind: "code",
    type: "Business dashboard",
    description:
      "Salon management dashboard for appointments, customers, staff, services, payments and reports, with role management for the owner.",
    built: [
      "Appointments, customers and staff, each with detail pages",
      "Services, payments and reports screens",
      "Roles and settings for admin control",
      "Responsive dashboard UI on Radix primitives",
    ],
    stack: ["TypeScript", "Next.js", "Tailwind CSS", "Radix UI"],
    live: "https://salon-management-gold.vercel.app/",
    liveDown: true,
    github: "https://github.com/dev-raheem/salon_management",
    color: "#0D0D0D",
  },
  {
    id: "flowbite-dashboard",
    name: "Flowbite Dashboard",
    kind: "code",
    type: "Admin dashboard",
    description:
      "Modern admin dashboard with authentication screens, product and user CRUD tables, two layouts, and pricing, settings and error pages.",
    built: [
      "Sign-in, sign-up, forgot/reset password and profile-lock screens",
      "Product and user CRUD tables",
      "Sidebar and stacked layouts",
      "Pricing, settings, maintenance and error pages",
    ],
    stack: ["TypeScript", "Next.js", "Tailwind CSS", "Radix UI"],
    live: "https://dashboard-flowbite.vercel.app",
    liveDown: true,
    github: "https://github.com/dev-raheem/dashboard_flowbite",
    color: "#3B5BDB",
  },
  {
    id: "stack-game",
    name: "Stack Game",
    kind: "code",
    type: "Browser game",
    description:
      "Browser stacking game with smooth animations, collision detection and progressive difficulty, running at a steady 60 fps on requestAnimationFrame.",
    built: [
      "Game loop on requestAnimationFrame",
      "Per-frame block overlap; trimmed pieces fall as debris with simple gravity",
      "Difficulty ramps up through block speed",
    ],
    stack: ["TypeScript", "HTML5 Canvas", "CSS3"],
    live: "https://stack-game-henna.vercel.app/",
    liveDown: true,
    github: "https://github.com/dev-raheem/stack_game",
    color: "#FF2E1F",
  },
  {
    id: "classic-portfolio",
    name: "Classic Portfolio",
    kind: "code",
    type: "Portfolio",
    description:
      "My earlier portfolio: education, skills, experience, projects and certifications on one responsive, accessible page.",
    built: [
      "Multi-section single-page layout with smooth scroll navigation",
      "Animated skill badges and project cards",
      "Static generation with the Next.js App Router",
    ],
    stack: ["TypeScript", "Next.js", "React", "Tailwind CSS"],
    live: "https://portfolio-raheem-khan.vercel.app/",
    liveDown: true,
    github: "https://github.com/dev-raheem/portfolio_raheem_khan",
    color: "#0D0D0D",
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
  { id: "github", label: "GitHub" },
  { id: "contact", label: "Contact" },
] as const;

export const footerTags = ["TYPESCRIPT", "REACT", "NEXT.JS", "FASTAPI"];
