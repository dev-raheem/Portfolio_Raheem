/**
 * THE COSMIC ENGINE — single source of truth for all portfolio content.
 * Edit this file to update the universe; no component hardcodes content.
 */

export const identity = {
  name: "Raheem Khan",
  location: "Jaunpur, India",
  title: "Frontend Engineer",
  tagline: "Frontend Engineer · Universe of Code",
  typingLoop: [
    "React Developer",
    "MERN Stack Engineer",
    "Performance Optimist",
    "UI Craftsman",
  ],
  phone: "+91 8112374100",
  email: "raheemkhan458@gmail.com",
  links: {
    github: "https://github.com/dev-raheem",
    linkedin: "https://linkedin.com/in/raheemkhan458",
    portfolio: "https://portfolio-raheem-khan.vercel.app/",
  },
  about: [
    "Born in Jaunpur, India — a coordinate in the universe where this story begins. Raheem builds interfaces the way stars build systems: with gravity, balance, and energy that pulls people in.",
    "Trained through the full-stack crucible of Masai School and forged across product teams at WebLight IT Solutions, Aigetai Private Limited, and UptoSkills, he treats the frontend as a physical medium — performance is mass, motion is force, and every pixel obeys the laws of the experience.",
    "His specialty is the MERN constellation: React interfaces orbiting Node services, bound together by clean architecture and an obsession with how things feel.",
  ],
};

/* ---------------- Skills: each skill is a star in the constellation ----------------
 * `links` reference other skill ids — hovering a star ignites its constellation paths.
 */
export type SkillStar = {
  id: string;
  label: string;
  group: "core" | "frontend" | "backend" | "tools";
  /** position in % of the constellation field */
  x: number;
  y: number;
  magnitude: number; // star size 1–3
  links: string[];
};

export const skillStars: SkillStar[] = [
  { id: "javascript", label: "JavaScript (ES6+)", group: "core", x: 34, y: 22, magnitude: 3, links: ["react", "node", "html", "sql"] },
  { id: "react", label: "React.js", group: "core", x: 50, y: 34, magnitude: 3, links: ["redux", "tailwind", "javascript", "node"] },
  { id: "node", label: "Node.js", group: "backend", x: 72, y: 28, magnitude: 3, links: ["express", "mongodb", "javascript", "react"] },
  { id: "html", label: "HTML5", group: "frontend", x: 18, y: 38, magnitude: 2, links: ["css", "javascript", "bootstrap"] },
  { id: "css", label: "CSS3", group: "frontend", x: 18, y: 56, magnitude: 2, links: ["html", "tailwind", "bootstrap"] },
  { id: "sql", label: "SQL", group: "core", x: 50, y: 12, magnitude: 2, links: ["javascript", "mysql", "mongodb"] },
  { id: "redux", label: "Redux", group: "frontend", x: 62, y: 48, magnitude: 2, links: ["react", "javascript"] },
  { id: "tailwind", label: "Tailwind CSS", group: "frontend", x: 36, y: 50, magnitude: 2, links: ["react", "css", "html"] },
  { id: "bootstrap", label: "Bootstrap", group: "frontend", x: 26, y: 72, magnitude: 1, links: ["css", "html"] },
  { id: "express", label: "Express.js", group: "backend", x: 84, y: 44, magnitude: 2, links: ["node", "mongodb", "mysql"] },
  { id: "mongodb", label: "MongoDB", group: "backend", x: 80, y: 62, magnitude: 2, links: ["node", "express", "sql"] },
  { id: "mysql", label: "MySQL", group: "backend", x: 68, y: 68, magnitude: 1, links: ["sql", "express", "node"] },
  { id: "git", label: "Git & GitHub", group: "tools", x: 42, y: 74, magnitude: 2, links: ["react", "node", "vercel"] },
  { id: "restapi", label: "REST APIs", group: "tools", x: 56, y: 82, magnitude: 2, links: ["node", "express", "postman"] },
  { id: "postman", label: "Postman", group: "tools", x: 72, y: 82, magnitude: 1, links: ["restapi", "express"] },
  { id: "vercel", label: "Vercel", group: "tools", x: 38, y: 88, magnitude: 1, links: ["react", "git", "node"] },
  { id: "dsa", label: "DSA", group: "tools", x: 52, y: 92, magnitude: 2, links: ["javascript", "sql"] },
];

/* ---------------- Experience: supernova nodes on the stellar timeline ---------------- */
export type SupernovaNode = {
  id: string;
  company: string;
  role: string;
  period: string;
  classification: string; // stellar metadata
  points: string[];
  hue: string;
};

export const experience: SupernovaNode[] = [
  {
    id: "weblight",
    company: "WebLight IT Solutions",
    role: "Web Development Intern",
    period: "Feb 2026 – Present",
    classification: "TYPE-IA · PRIMARY SEQUENCE",
    points: [
      "Built reusable, accessible React.js component libraries, accelerating feature development velocity across multiple projects.",
      "Improved core web performance via lazy loading, code splitting, and asset optimisation; enforced standards through regular code reviews.",
    ],
    hue: "#00F5FF",
  },
  {
    id: "aigetai",
    company: "Aigetai Private Limited",
    role: "MERN Stack Developer",
    period: "Dec 2025 – May 2026",
    classification: "TYPE-II · RAPID EXPANSION",
    points: [
      "Architected full-stack features with MongoDB, Express.js, React.js, and Node.js; optimised API response structures, reducing latency by ~25%.",
      "Designed RESTful APIs with robust input validation; leveraged Redux for state management, cutting redundant server calls by 30%.",
      "Delivered sprint milestones consistently in Agile sprints, contributing to production releases with zero critical post-deployment bugs.",
    ],
    hue: "#FFD166",
  },
  {
    id: "uptoskills",
    company: "UptoSkills",
    role: "Frontend Developer",
    period: "Feb 2026 – May 2026",
    classification: "TYPE-III · STELLAR FORGE",
    points: [
      "Delivered pixel-perfect, responsive UIs with React.js and Tailwind CSS from Figma designs; resolved cross-browser compatibility issues across all major browsers.",
      "Mentored junior developers on component architecture, semantic HTML, and WCAG accessibility best practices.",
    ],
    hue: "#7B2FBE",
  },
  {
    id: "masai",
    company: "Masai School",
    role: "Full Stack Developer",
    period: "Aug 2024 – Oct 2025",
    classification: "PROTO-STAR · FIRST IGNITION",
    points: [
      "Engineered 10+ end-to-end MERN applications covering JWT/bcrypt authentication, CRUD workflows, and automated Vercel/Netlify deployment pipelines.",
      "Solved 100+ DSA problems (arrays, trees, graphs, dynamic programming), building strong algorithmic problem-solving proficiency.",
    ],
    hue: "#E8EBF4",
  },
];

/* ---------------- Education ---------------- */
export const education = [
  {
    institution: "Veer Bahadur Singh Purvanchal University",
    program: "Master of Computer Applications (MCA) — Computer Software Engineering",
    period: "Aug 2022 – Aug 2024",
    location: "Jaunpur, India",
  },
  {
    institution: "Veer Bahadur Singh Purvanchal University",
    program: "Bachelor of Science — Mathematics & Computer Science",
    period: "Jul 2019 – Jul 2022",
    location: "Jaunpur, India",
  },
  {
    institution: "Masai School",
    program: "Full Stack Web Development (MERN)",
    period: "Aug 2024 – Oct 2025",
    location: "Bengaluru, India",
  },
];

/* ---------------- Projects: spiral galaxies ---------------- */
export type ProjectGalaxy = {
  id: string;
  name: string;
  designation: string; // galaxy catalog id
  description: string;
  stack: string[];
  github: string;
  live: string;
  architecture: string;
  hue: string;
};

export const projects: ProjectGalaxy[] = [
  {
    id: "salon",
    name: "Salon Management System",
    designation: "NGC-SALON · SPIRAL CLASS",
    description:
      "Full-stack salon booking platform featuring appointment scheduling, service catalogue, and admin dashboard with role-based access control. Responsive UI optimised for mobile and desktop.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/dev-raheem/salon_management",
    live: "https://salon-management-gold.vercel.app/",
    architecture:
      "MERN architecture with role-based access control. REST endpoints handle scheduling conflicts server-side; the client renders availability as an optimistic UI. Deployed on Vercel with automated CI/CD pipeline.",
    hue: "#00F5FF",
  },
  {
    id: "classic-portfolio",
    name: "Classic Portfolio",
    designation: "NGC-PORT · ELLIPTICAL CLASS",
    description:
      "A polished frontend engineer portfolio with education, skills, experience, projects, and certifications — responsive, accessible, and deployed on Vercel.",
    stack: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    github: "https://github.com/dev-raheem/Portfolio_Raheem",
    live: "https://portfolio-raheem-khan.vercel.app/",
    architecture:
      "Multi-section single-page layout with smooth scroll navigation, animated skill badges, and project cards with live demo links. Static generation via Next.js App Router with Tailwind utility styling.",
    hue: "#4B5FD6",
  },
  {
    id: "stack-game",
    name: "Stack Game",
    designation: "NGC-STACK · IRREGULAR CLASS",
    description:
      "Interactive browser stacking game with smooth animations, collision detection, and progressive difficulty scaling. Optimised game-loop rendering using requestAnimationFrame for consistent 60 fps across all devices.",
    stack: ["JavaScript", "HTML5 Canvas", "CSS3"],
    github: "https://github.com/dev-raheem/stack_game/tree/main/my-project",
    live: "https://stack-game-henna.vercel.app/",
    architecture:
      "Pure JavaScript game loop on requestAnimationFrame. Block overlap is computed per frame; trimmed segments become falling debris with simple gravity integration. Progressive difficulty scaling via speed ramp.",
    hue: "#FFD166",
  },
];

/* ---------------- Certifications: ancient relics ---------------- */
export const certifications = [
  {
    id: "cwp-cert",
    name: "Certified Web Professional — Web Developer (CWP)",
    issuer: "UptoSkills · Feb 2026",
    glyph: "◈",
    era: "RELIC · FIRST EPOCH",
    link: "https://drive.google.com/file/d/1GXMmXr1BS13Axq-EQDzAdPGLhTtD7yWi/view?usp=sharing",
  },
  {
    id: "accenture-cert",
    name: "Accenture Nordics — Software Engineering Job Simulation",
    issuer: "Forage · Jan 2025",
    glyph: "✦",
    era: "RELIC · SECOND EPOCH",
    link: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/xhih9yFWsf6AYfngd/HNpZwZcuYwona2d8Y_xhih9yFWsf6AYfngd_xenftrRCHCf37dGj3_1736235821660_completion_certificate.pdf",
  },
];

/* ---------------- Space phases for the theme engine ---------------- */
export type SpacePhase = {
  id: string;
  name: string;
  from: number; // scroll progress 0–1
  accent: string;
  accentSoft: string;
  bgDeep: string;
  bgTint: string;
  glow: number;
  particleMode: "drift" | "expand" | "slow" | "vortex" | "quantum";
};

export const spacePhases: SpacePhase[] = [
  {
    id: "birth-nebula",
    name: "BIRTH NEBULA",
    from: 0,
    accent: "#7B2FBE",
    accentSoft: "rgba(123,47,190,0.18)",
    bgDeep: "#04050D",
    bgTint: "#1A0533",
    glow: 0.7,
    particleMode: "drift",
  },
  {
    id: "solar-expansion",
    name: "SOLAR EXPANSION",
    from: 0.2,
    accent: "#FFD166",
    accentSoft: "rgba(255,209,102,0.16)",
    bgDeep: "#070509",
    bgTint: "#2A1505",
    glow: 0.9,
    particleMode: "expand",
  },
  {
    id: "dark-matter",
    name: "DARK MATTER",
    from: 0.4,
    accent: "#4B5FD6",
    accentSoft: "rgba(75,95,214,0.16)",
    bgDeep: "#030308",
    bgTint: "#0A0E24",
    glow: 0.4,
    particleMode: "slow",
  },
  {
    id: "event-horizon",
    name: "EVENT HORIZON",
    from: 0.6,
    accent: "#7B2FBE",
    accentSoft: "rgba(123,47,190,0.2)",
    bgDeep: "#08030F",
    bgTint: "#1A0533",
    glow: 1,
    particleMode: "vortex",
  },
  {
    id: "quantum-void",
    name: "QUANTUM VOID",
    from: 0.8,
    accent: "#00F5FF",
    accentSoft: "rgba(0,245,255,0.14)",
    bgDeep: "#020308",
    bgTint: "#03182A",
    glow: 0.8,
    particleMode: "quantum",
  },
];

export const sections = [
  { id: "hero", label: "SINGULARITY" },
  { id: "about", label: "ORIGIN" },
  { id: "education", label: "ARCHIVES" },
  { id: "skills", label: "CONSTELLATION" },
  { id: "experience", label: "SUPERNOVAE" },
  { id: "projects", label: "GALAXIES" },
  { id: "certifications", label: "RELICS" },
  { id: "contact", label: "TRANSMISSION" },
] as const;
