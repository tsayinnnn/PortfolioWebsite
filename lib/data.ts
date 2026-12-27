import { DEV_CV, VA_CV } from "./links";

const PINK = "#E98BCF";
const VIOLET = "#8B86BE";
const TEAL = "#3F8798";
const SAGE = "#8FA584";
const GOLD = "#D6BA7F";

export type WalletId = "dev" | "va";

export type Wallet = {
  label: string;
  balance: string;
  balanceNote: string;
  title: string;
  line: string;
  tools: string[];
  services: { title: string; text: string; color: string }[];
  accent: string;
  glow: string;
  cv: string;
  cvLabel: string;
};

export const WALLETS: Record<WalletId, Wallet> = {
  dev: {
    label: "Dev wallet",
    balance: "3+ yrs",
    balanceNote: "of production web and AI work",
    title: "Software development and AI automation",
    line: "Full-stack builds, API and payment integrations, and AI workflows, taken from the first client call to a live deployment.",
    tools: ["TypeScript", "React", "Next.js", "Node.js", "PHP", "Python", "SQL", "Supabase", "Stripe", "REST APIs", "Webhooks", "Figma"],
    services: [
      { title: "Web apps", text: "React and Next.js front ends connected to real backends and CMSs.", color: PINK },
      { title: "Integrations", text: "REST APIs, webhooks and Stripe flows that keep your data in sync.", color: VIOLET },
      { title: "AI automation", text: "Prompt engineering, LLM evaluation and chatbots that handle real queries.", color: TEAL },
      { title: "Design to code", text: "User flows and Figma prototypes turned into fast, accessible pages.", color: GOLD },
    ],
    accent: "#F2A8DE",
    glow: "rgba(233,139,207,0.35)",
    cv: DEV_CV,
    cvLabel: "Download developer CV",
  },
  va: {
    label: "Technical VA wallet",
    balance: "6 services",
    balanceNote: "for busy founders and small teams",
    title: "CRM, data, admin and WordPress support",
    line: "Part-time support that keeps your CRM clean, your spreadsheets right and your website up to date, with automations to cut the busywork.",
    tools: ["HubSpot", "GoHighLevel", "Google Workspace", "Excel", "Notion", "ClickUp", "Trello", "Zapier", "Make", "WordPress", "Shopify", "Canva"],
    services: [
      { title: "CRM management", text: "Lead and contact updates, pipelines, tags and clean-ups.", color: PINK },
      { title: "Data entry", text: "Accurate entry, tidy spreadsheets, formulas and reports.", color: VIOLET },
      { title: "Admin support", text: "Inbox, calendar, documents and SOPs kept in order.", color: TEAL },
      { title: "WordPress and e-commerce", text: "Page updates, plugins and WooCommerce or Shopify listings.", color: SAGE },
      { title: "Workflow automation", text: "Zapier and Make flows that move data between your tools.", color: GOLD },
      { title: "Support and design", text: "Customer inquiries, chatbot setup and Canva graphics.", color: PINK },
    ],
    accent: "#9FD3DC",
    glow: "rgba(63,135,152,0.45)",
    cv: VA_CV,
    cvLabel: "Download VA CV",
  },
};

export const SKILLS = ["React", "Next.js", "TypeScript", "Stripe", "Supabase", "HubSpot", "Zapier", "WordPress", "Python", "LLM evaluation", "Figma", "Google Sheets", "Canva", "Shopify"];

export const STATS = [
  { value: "3+ years", text: "shipping client work since 2023" },
  { value: "3 countries", text: "worked with so far, open to clients anywhere" },
  { value: "Magna Cum Laude", text: "BS Computer Engineering, 2026" },
];

export const FACTS = [
  { label: "Based in", value: "Philippines, GMT+8" },
  { label: "Works with", value: "Clients anywhere" },
  { label: "Languages", value: "English, Filipino" },
];

export type Project = {
  id: string;
  title: string;
  text: string;
  image: string;
  alt: string;
  wallets: WalletId[];
  meta: string;
  link?: { href: string; label: string };
};

export const PROJECTS: Project[] = [
  {
    id: "cashniya",
    title: "cashNiya template site",
    text: "Next.js site with free printable savings challenges, budget and debt trackers, and 2027 planners.",
    image: "/images/project-cashniya-home.webp",
    alt: "cashNiya website homepage with printable savings and debt trackers",
    wallets: ["dev"],
    meta: "2026",
    link: { href: "https://cashniya.vercel.app/", label: "Visit site" },
  },
  {
    // Under NDA: illustration only, no link.
    id: "ndp",
    title: "New Driver Programme sites",
    text: "WordPress and custom PHP/JS sites with Stripe payments, webhooks and automated data sync.",
    image: "/images/project-ndp.webp",
    alt: "New Driver Programme website and payment flow illustration",
    wallets: ["dev", "va"],
    meta: "2026–now",
  },
  {
    // Under NDA: illustration only, no link.
    id: "alignerr",
    title: "LLM prompt and evaluation work",
    text: "Prompt libraries and gold-standard datasets for code and reasoning models at Alignerr.",
    image: "/images/project-alignerr.webp",
    alt: "Prompt, model output and evaluation illustration",
    wallets: ["dev"],
    meta: "2026",
  },
  {
    id: "iwave",
    title: "iWave website and web apps",
    text: "Full-stack builds from schema and API routes to deployment and performance tuning.",
    image: "/images/project-iwave.webp",
    alt: "iWave website homepage",
    wallets: ["dev"],
    meta: "2025–26",
    link: { href: "https://iwave.com.ph/", label: "Visit site" },
  },
  {
    id: "empatho",
    title: "Empatho website",
    text: "Concept to launch: user flows, a small design system and a fast, accessible build.",
    image: "/images/project-empatho.webp",
    alt: "Empatho website on a desktop monitor",
    wallets: ["dev"],
    meta: "2025–26",
    link: { href: "https://empatho.sg/", label: "Visit site" },
  },
  {
    id: "linetype",
    title: "Linetype website and AI chatbot",
    text: "Web development, app design and an AI chatbot that answers customer questions.",
    image: "/images/project-linetype.webp",
    alt: "Linetype mobile app screens",
    wallets: ["dev", "va"],
    meta: "2024",
    link: { href: "https://www.linetype.co/", label: "Visit site" },
  },
  {
    id: "oneloyal",
    title: "ONELOYAL mobile app",
    text: "Mobile app interface and front end, live on Google Play.",
    image: "/images/project-oneloyal.webp",
    alt: "ONELOYAL mobile app screens",
    wallets: ["dev"],
    meta: "Cygntek",
    link: { href: "https://play.google.com/store/apps/details?id=com.cygntek.oneloyal", label: "Get the app" },
  },
];

export const DESIGNS = [
  { title: "Nenet's Kitchen", kind: "Logo design", image: "/images/design-nenets-kitchen.webp" },
  { title: "ONELOYAL", kind: "Full branding", image: "/images/design-oneloyal-branding.webp" },
  { title: "Cygntek", kind: "Brand identity", image: "/images/design-cygntek.webp" },
  { title: "ONELOYAL app promos", kind: "Social media ads", image: "/images/design-oneloyal-promos.webp" },
  { title: "ONELOYAL launch visual", kind: "Promotional graphic", image: "/images/design-oneloyal-launch.webp" },
  { title: "MINDS BulSU website", kind: "UI design", image: "/images/design-minds.webp" },
  { title: "Web dashboard", kind: "UI design", image: "/images/design-dashboard.webp" },
  { title: "Portfolio website", kind: "UI design", image: "/images/design-portfolio.webp" },
];

export const STATEMENTS = [
  {
    company: "New Driver Programme Ltd, UK",
    type: "Independent contractor",
    role: "Forward Deployed Software Developer",
    text: "Build and run several production sites and apps, with API integrations, webhooks, Stripe flows and documentation.",
    period: "May 2026 – now",
    color: PINK,
  },
  {
    company: "Alignerr",
    type: "Contract",
    role: "AI Data Specialist (Semantic Prompt Engineering)",
    text: "Wrote and tested prompt libraries and benchmark datasets to make LLM output more reliable.",
    period: "Jan – Mar 2026",
    color: VIOLET,
  },
  {
    company: "iWave Inc., Makati",
    type: "Project-based",
    role: "Full-Stack Web Developer and UI/UX Designer",
    text: "Designed and built full-stack web apps, from Figma prototypes to deployment.",
    period: "Sep 2025 – Mar 2026",
    color: TEAL,
  },
  {
    company: "Empatho Pte Ltd., Singapore",
    type: "Part-time",
    role: "UI/UX Designer and Front-End Developer",
    text: "Took the company website from idea to launch with a small design system.",
    period: "Aug 2025 – May 2026",
    color: SAGE,
  },
  {
    company: "iWave Inc., Makati",
    type: "Internship",
    role: "Software Developer Intern",
    text: "Wrote and ran test cases across functional, regression, UAT and load testing.",
    period: "Jun – Sep 2025",
    color: GOLD,
  },
  {
    company: "Linetype Technologies Pte Ltd., Singapore",
    type: "Part-time",
    role: "Tech Executive Officer and UI/UX Tester",
    text: "Integrated an AI chatbot into the company website through its API.",
    period: "Jun – Aug 2024",
    color: PINK,
  },
  {
    company: "Cygntek, Bulacan",
    type: "Design team lead",
    role: "Front-End Developer",
    text: "Designed and built a mobile app and led the design team on branding.",
    period: "Sep 2023 – Jun 2025",
    color: VIOLET,
  },
];

export const CREDENTIALS = [
  { title: "Magna Cum Laude", by: "BS Computer Engineering, Bulacan State University, 2026", color: PINK },
  { title: "Best Thesis and Best Presenter", by: "BulSU Computer Engineering, 2026", color: VIOLET },
  { title: "DOST S&T Scholar", by: "R.A. 7687 Undergraduate Scholarship", color: TEAL },
  { title: "HCIA-AI V4.0", by: "Huawei ICT Academy, 2025", color: SAGE },
  { title: "HCCDA – Tech Essentials", by: "Huawei ICT Academy, 2026", color: GOLD },
  { title: "Google IT Support Professional", by: "Google, 2025", color: PINK },
  { title: "Networking Basics", by: "Cisco, 2025", color: VIOLET },
  { title: "Civil Service Professional", by: "Civil Service Commission, 2024", color: TEAL },
];
