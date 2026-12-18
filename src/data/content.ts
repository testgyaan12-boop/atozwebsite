import type { LucideIcon } from "lucide-react";
import {
  AtSign,
  Braces,
  BriefcaseBusiness,
  Bug,
  Camera,
  Code2,
  CreditCard,
  Gauge,
  Globe,
  HeartHandshake,
  Layers,
  LifeBuoy,
  MessagesSquare,
  PenTool,
  Rocket,
  Search,
  ShieldCheck,
  Smartphone,
  Wrench,
} from "lucide-react";

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
  accent: string;
  tags: string[];
};

export const services: Service[] = [
  {
    title: "Website Development",
    description:
      "Fast, responsive, conversion-focused websites that make your brand unforgettable and turn visitors into customers.",
    icon: Globe,
    accent: "#22d3ee",
    tags: ["React", "Next.js", "CMS"],
  },
  {
    title: "Web & Mobile Apps",
    description:
      "Powerful web platforms and cross-platform mobile apps engineered for smooth performance on every screen.",
    icon: Smartphone,
    accent: "#818cf8",
    tags: ["React Native", "Flutter", "PWA"],
  },
  {
    title: "SaaS Platforms",
    description:
      "From MVP to scale, we build secure multi-tenant SaaS products with billing, dashboards and everything in between.",
    icon: Layers,
    accent: "#c084fc",
    tags: ["Multi-tenant", "Billing", "Dashboards"],
  },
  {
    title: "Payment Gateway Integration",
    description:
      "Reliable, secure checkout flows with popular gateways, subscriptions and automated reconciliation.",
    icon: CreditCard,
    accent: "#34d399",
    tags: ["Stripe", "Razorpay", "PayPal"],
  },
  {
    title: "Web Security",
    description:
      "Security audits, hardening and monitoring that keep your data, users and reputation protected around the clock.",
    icon: ShieldCheck,
    accent: "#fbbf24",
    tags: ["OWASP", "Audits", "SSL"],
  },
  {
    title: "Code Review & Bug Fixing",
    description:
      "Senior-level code reviews, performance tuning and fast, permanent fixes for stubborn bugs.",
    icon: Bug,
    accent: "#fb7185",
    tags: ["Refactoring", "Debugging", "QA"],
  },
  {
    title: "API Development & Integration",
    description:
      "Clean REST and GraphQL APIs plus seamless connections to the tools your business already relies on.",
    icon: Braces,
    accent: "#38bdf8",
    tags: ["REST", "GraphQL", "Webhooks"],
  },
  {
    title: "Website Maintenance",
    description:
      "Proactive updates, backups, monitoring and support so your site stays fast, secure and online.",
    icon: Wrench,
    accent: "#2dd4bf",
    tags: ["Monitoring", "Backups", "Support"],
  },
];

export const technologies = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Python",
  "Flutter",
  "React Native",
  "PostgreSQL",
  "MongoDB",
  "AWS",
  "Docker",
  "Stripe",
  "GraphQL",
  "Tailwind CSS",
];

export const heroStats = [
  { value: 8, suffix: "", label: "Core services" },
  { value: 100, suffix: "%", label: "Code ownership" },
  { value: 24, suffix: "/7", label: "Support available" },
  { value: 6, suffix: "", label: "Step delivery process" },
];

export type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const whyUsFeatures: Feature[] = [
  {
    title: "Security built in",
    description:
      "From secure authentication to OWASP-aware coding, protection is part of every sprint, not an afterthought.",
    icon: ShieldCheck,
  },
  {
    title: "Clear communication",
    description:
      "Regular demos, honest timelines and a single point of contact keep you in the loop at every stage.",
    icon: MessagesSquare,
  },
  {
    title: "Built for performance",
    description:
      "Fast-loading, search-friendly products engineered to scale smoothly as your traffic and team grow.",
    icon: Gauge,
  },
  {
    title: "Long-term partnership",
    description:
      "Launch is just the beginning. We stay close with proactive maintenance and continuous improvements.",
    icon: HeartHandshake,
  },
];

export const healthMetrics = [
  { label: "Code quality", value: 98 },
  { label: "Performance", value: 96 },
  { label: "Security", value: 100 },
  { label: "Test coverage", value: 92 },
];

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  initials: string;
  experience: string;
  accent: string;
  icon: LucideIcon;
  skills: string[];
};

export const teamMembers: TeamMember[] = [
  {
    name: "Majid Ali Chaudhary",
    role: "Founder & JAVA Full-Stack Developer",
    bio: "Turns complex business ideas into clean, scalable products and keeps every decision focused on real outcomes.",
    initials: "MAC",
    experience: "9+ yrs",
    accent: "#22d3ee",
    icon: Code2,
    skills: ["Java", "Spring Boot", "Mysql", "Payment Getway", "Rest Api", "AWS"],
  },
  {
    name: "Diya Kapoor",
    role: "UI/UX Design Lead",
    bio: "Designs intuitive interfaces and thoughtful brand experiences that feel effortless and turn visitors into loyal users.",
    initials: "DK",
    experience: "7+ yrs",
    accent: "#c084fc",
    icon: PenTool,
    skills: ["Figma", "Design Systems", "UX Research"],
  },
  {
    name: "Rohan Verma",
    role: "Mobile & SaaS Engineer",
    bio: "Builds cross-platform apps and multi-tenant SaaS products that stay fast and reliable from MVP to scale.",
    initials: "RV",
    experience: "6+ yrs",
    accent: "#34d399",
    icon: Smartphone,
    skills: ["Flutter", "React Native", "SaaS"],
  },
  {
    name: "Ishita Rao",
    role: "Security & QA Lead",
    bio: "Keeps every release rock-solid with thorough testing, sharp code reviews and security-first thinking.",
    initials: "IR",
    experience: "8+ yrs",
    accent: "#fb7185",
    icon: ShieldCheck,
    skills: ["OWASP", "Automation", "QA"],
  },
];

export type ProcessStep = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const processSteps: ProcessStep[] = [
  {
    title: "Discover & Strategize",
    description:
      "We start with a deep-dive workshop to understand your goals, users, competitors and technical requirements.",
    icon: Search,
  },
  {
    title: "Design the Experience",
    description:
      "Wireframes and polished interfaces that feel intuitive, look distinctive and guide users toward action.",
    icon: PenTool,
  },
  {
    title: "Develop & Iterate",
    description:
      "Clean, scalable code shipped in agile sprints with regular demos, so you always know what is happening.",
    icon: Code2,
  },
  {
    title: "Test & Secure",
    description:
      "Automated tests, manual QA, code reviews and security checks catch problems before your users do.",
    icon: ShieldCheck,
  },
  {
    title: "Launch with Confidence",
    description:
      "Smooth deployment, performance checks and analytics setup, with zero-drama go-live support.",
    icon: Rocket,
  },
  {
    title: "Support & Grow",
    description:
      "Ongoing maintenance, monitoring and enhancements that keep your product healthy as it scales.",
    icon: LifeBuoy,
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
  accent: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "AtoZ Tech Mantra rebuilt our booking platform from the ground up. The new site is blazing fast, effortless to manage and conversions have climbed every month since launch.",
    name: "Priya Sharma",
    role: "Founder, Wanderly",
    initials: "PS",
    accent: "#22d3ee",
  },
  {
    quote:
      "They integrated our payment stack and reconciled everything flawlessly. Checkout failures dropped dramatically and our customers finally have a smooth experience.",
    name: "Arjun Mehta",
    role: "COO, PayNest Retail",
    initials: "AM",
    accent: "#818cf8",
  },
  {
    quote:
      "Their code review uncovered issues our previous team had missed for months. Clear feedback, quick fixes and a much more stable product. True professionals.",
    name: "Sarah Williams",
    role: "Product Lead, CloudNest",
    initials: "SW",
    accent: "#c084fc",
  },
];

export const faqs = [
  {
    question: "How long does a typical project take?",
    answer:
      "A focused website usually takes 2–4 weeks, while web apps and SaaS platforms typically run 8–16 weeks depending on scope. After a short discovery call, we will share a clear timeline with milestones.",
  },
  {
    question: "Do you work with startups as well as established businesses?",
    answer:
      "Absolutely. We work with early-stage founders validating an idea, growing SMEs and established teams that need extra development firepower.",
  },
  {
    question: "Can you take over an existing project or codebase?",
    answer:
      "Yes. We start with a code review and technical audit, then create a practical roadmap for fixing issues, improving performance and shipping new features without disrupting your users.",
  },
  {
    question: "How is pricing decided?",
    answer:
      "Every project is scoped individually. After understanding your requirements, we recommend a fixed-price package for well-defined work or a monthly retainer for ongoing development and support.",
  },
  {
    question: "Do you provide support after launch?",
    answer:
      "Yes. Every launch includes a post-release support window, and we offer ongoing maintenance plans covering updates, backups, monitoring, security patches and enhancements.",
  },
  {
    question: "Which industries do you have experience in?",
    answer:
      "Our team has built solutions for e-commerce, fintech, healthcare, education, real estate, logistics and SaaS, adapting quickly to each industry's unique workflows.",
  },
];

export type Social = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const socials: Social[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com", icon: BriefcaseBusiness },
  // { label: "GitHub", href: "https://github.com", icon: Code2 },
  { label: "Instagram", href: "https://www.instagram.com", icon: Camera },
  { label: "X", href: "https://x.com", icon: AtSign },
];
