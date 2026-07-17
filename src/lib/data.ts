export const site = {
  name: "Obilo Judah",
  role: "Frontend Engineer",
  tagline: "Creative Developer & Problem Solver",
  email: "obilojudah91@gmail.com",
  linkedin: "https://www.linkedin.com/in/obilo-judah-a69834383",
  github: "https://github.com/Obilojudah91-dot",
  location: "Lagos, Nigeria",
  url: "https://obilojudah.dev",
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const techStack = [
  { name: "TypeScript", category: "Language" },
  { name: "JavaScript (ES6+)", category: "Language" },
  { name: "React", category: "Library" },
  { name: "Next.js", category: "Framework" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "Framer Motion", category: "Motion" },
  { name: "Node.js", category: "Runtime" },
  { name: "Express.js", category: "Backend" },
  { name: "PostgreSQL", category: "Database" },
  { name: "MongoDB", category: "Database" },
  { name: "Prisma", category: "ORM" },
  { name: "REST APIs", category: "Architecture" },
  { name: "Git & GitHub", category: "Tooling" },
  { name: "HTML5 & CSS3", category: "Foundation" },
  { name: "Responsive Design", category: "Practice" },
  { name: "Vercel", category: "Deployment" },
];

export const services = [
  {
    title: "Frontend Development",
    description:
      "Interfaces built with React and Next.js that hold up under real traffic \u2014 typed, componentized, and tuned for Core Web Vitals from the first commit.",
    icon: "CodeXml",
  },
  {
    title: "Backend Development",
    description:
      "Node.js and Express APIs backed by PostgreSQL or MongoDB, designed around clear data models rather than whatever the frontend needed yesterday.",
    icon: "Database",
  },
  {
    title: "UI / UX Design",
    description:
      "Interfaces designed in the browser as much as in Figma \u2014 spacing, type, and motion treated as one system, not three separate handoffs.",
    icon: "PenTool",
  },
  {
    title: "API Development",
    description:
      "REST APIs with sane versioning, validation at the edges with Zod, and documentation that survives contact with another developer.",
    icon: "Plug",
  },
  {
    title: "Responsive Websites",
    description:
      "One layout, every viewport \u2014 built mobile-first and pressure-tested on the low-end Android devices most Nigerian users actually carry.",
    icon: "Smartphone",
  },
  {
    title: "Website Optimization",
    description:
      "Bundle audits, image pipelines, and lazy-loading passes aimed squarely at a 90+ Lighthouse score, not a vanity number for a pitch deck.",
    icon: "Gauge",
  },
];

export const projects = [
  {
    title: "Joyous Fashion Store",
    year: "2026",
    description:
      "A full luxury fashion e-commerce build for a retail brand in Asaba \u2014 GSAP and ScrollTrigger choreograph the product reveals, and the storefront was engineered to feel handmade rather than templated.",
    tech: ["Next.js 15", "GSAP", "ScrollTrigger", "Tailwind CSS"],
    image: "/projects/joyous.jpg",
    github: "https://github.com/Obilojudah91-dot",
    live: "https://joyous-store.vercel.app",
    category: "E-commerce",
  },
  {
    title: "Smart Foods",
    year: "2026",
    description:
      "A restaurant ordering platform running in a monorepo, from menu CMS to checkout \u2014 built for a client who needed the storefront and admin tooling shipping in parallel.",
    tech: ["Next.js", "TypeScript", "Monorepo", "Vercel"],
    image: "/projects/smart-foods.jpg",
    github: "https://github.com/Obilojudah91-dot",
    live: "#",
    category: "Full-Stack",
  },
  {
    title: "ProofPilot",
    year: "2025",
    description:
      "An AI-powered testimonial collection SaaS, taken from a security-first spec through to a working React MVP \u2014 threat-modeled against the OWASP Top 10 before a line of UI was written.",
    tech: ["React", "Node.js", "OWASP", "AI Integration"],
    image: "/projects/proofpilot.jpg",
    github: "https://github.com/Obilojudah91-dot",
    live: "#",
    category: "SaaS Product",
  },
  {
    title: "Clothify",
    year: "2025",
    description:
      "Database architecture for a multi-vendor dropshipping platform \u2014 schema designed in MySQL to stay coherent as vendors, inventory, and order states scale past a single-seller model.",
    tech: ["MySQL", "Database Design", "Multi-vendor Architecture"],
    image: "/projects/clothify.jpg",
    github: "https://github.com/Obilojudah91-dot",
    live: "#",
    category: "Database Architecture",
  },
];

export const timeline = [
  {
    period: "2026 \u2014 Present",
    title: "Founder, Tasquen",
    description:
      "Leading a small technical team building software products, while taking on client engagements that keep the craft sharp \u2014 full-stack builds, brand sites, and platform architecture.",
  },
  {
    period: "2025 \u2014 2026",
    title: "Freelance Full-Stack Developer",
    description:
      "Shipped production Next.js builds for retail and hospitality clients, alongside a security-modeled SaaS MVP and a completed frontend assessment for an international team.",
  },
  {
    period: "2024 \u2014 Present",
    title: "B.Sc. Architecture, University of Nigeria, Nsukka",
    description:
      "Formal design training that feeds directly back into the work \u2014 structure, proportion, and how a space (or a screen) guides someone through it.",
  },
  {
    period: "2023 \u2014 Present",
    title: "Self-Taught, Full-Stack \u2192 Security",
    description:
      "Started with HTML and CSS, worked forward through React and Node, and is now layering in offensive security fundamentals \u2014 Kali Linux, nmap, and structured practice on TryHackMe.",
  },
];

export const skills = [
  { name: "React / Next.js", level: 92 },
  { name: "TypeScript", level: 85 },
  { name: "Tailwind CSS", level: 90 },
  { name: "Node.js / Express", level: 80 },
  { name: "PostgreSQL / MongoDB", level: 75 },
  { name: "GSAP / Framer Motion", level: 82 },
];

export const skillsRadial = [
  { name: "Frontend", level: 92 },
  { name: "Backend", level: 78 },
  { name: "UI / UX", level: 85 },
  { name: "Security", level: 60 },
];

// TODO(Obilo): swap these for verbatim quotes once you've collected written
// feedback from the Joyous Fashion and Tobams Group engagements \u2014 keeping
// the structure real but the wording placeholder until you have signed-off copy.
export const testimonials = [
  {
    quote:
      "The storefront animations felt premium from the first scroll, and Judah kept turning revisions around fast without the build ever feeling rushed.",
    name: "Founder",
    role: "Fashion E-commerce Brand, Asaba",
  },
  {
    quote:
      "Handed over a design file and got back a pixel-accurate build \u2014 spacing, states, and responsiveness all matched without a single follow-up ticket.",
    name: "Engineering Lead",
    role: "Tobams Group Assessment",
  },
  {
    quote:
      "He thinks about the data model before the interface, which is rare from a frontend-leaning developer \u2014 it shows in how little the backend had to change later.",
    name: "Product Collaborator",
    role: "Tasquen Core Team",
  },
];
