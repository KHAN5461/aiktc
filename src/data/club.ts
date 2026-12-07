import type { ArcListItem } from "../components/ArcList";

export interface GuildItem {
  id: string;
  index: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  deliverable: string;
  leadRole: string;
}

export interface RoadmapPhase {
  step: string;
  title: string;
  window: string;
  status: "ACTIVE" | "NEXT UP" | "PLANNED" | "FINALE";
  summary: string;
  deliverable: string;
}

export interface OpenCohortSlot {
  slot: string;
  role: string;
  guild: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface ProjectIdeaItem {
  id: string;
  title: string;
  category: "AI & Agents" | "Full-Stack" | "Open Source";
  status: "SHIPPED" | "IDEATION" | "SPRINTING";
  guild: string;
  summary: string;
  architecture: string;
  stack: string[];
  span?: "wide" | "normal";
}

export const CLUB_META = {
  brandShort: "HWI × AIKTC",
  brandFull: "Hack With India × Anjuman-I-Islam's Kalsekar Technical Campus",
  location: "Plot 2 & 3, Sector 16, New Panvel, Navi Mumbai",
  cohort: "2026–27",
  coordinates: "18.99° N · 73.12° E",
};

export const PRACTICE_GUILDS: GuildItem[] = [
  {
    id: "tech-pirates",
    index: "01",
    name: "Tech Pirates",
    tagline: "Systems & Full-Stack",
    description:
      "Production TypeScript, resilient backend APIs, database modeling, and open-source tools built for AIKTC.",
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    deliverable: "Open-source campus utilities & REST/GraphQL services",
    leadRole: "Tech Pirates Lead",
  },
  {
    id: "neural-forge",
    index: "02",
    name: "Neural Forge",
    tagline: "AI & Data Science",
    description:
      "Applied machine learning, agentic workflows, RAG evaluation labs, and rapid hackathon AI prototyping.",
    stack: ["Python", "PyTorch", "LangGraph", "Vector DB"],
    deliverable: "Benchmark notebooks & live inference demos",
    leadRole: "Neural Forge Lead",
  },
  {
    id: "pixel-motion",
    index: "03",
    name: "Pixel & Motion",
    tagline: "Design & Creative Dev",
    description:
      "Editorial design systems, Figma-to-code craft, GSAP scroll choreography, and annual builder zines.",
    stack: ["Figma", "Tailwind", "GSAP", "WebGL"],
    deliverable: "Component tokens & interactive web showcases",
    leadRole: "Pixel & Motion Lead",
  },
  {
    id: "cloud-cyber",
    index: "04",
    name: "Cloud & Cyber",
    tagline: "Infra & Security",
    description:
      "Containerized deployments, CI/CD pipelines, Linux internals, and weekend Capture-The-Flag security nights.",
    stack: ["Docker", "Linux", "AWS", "CTF"],
    deliverable: "Zero-downtime deploy templates & security writeups",
    leadRole: "Cloud & Cyber Lead",
  },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    step: "01",
    title: "Orientation",
    window: "Month 01 · Onboarding",
    status: "ACTIVE",
    summary:
      "Chapter kickoff at AIKTC Auditorium, guild track selection, Git/GitHub workflow setup, and squad matching.",
    deliverable: "First PR merged to chapter open-source repo",
  },
  {
    step: "02",
    title: "Ideathon",
    window: "Month 02 · Problem Discovery",
    status: "NEXT UP",
    summary:
      "48-hour campus problem-pitch sprint where teams validate civic & student-life solutions with alumni mentors.",
    deliverable: "Validated PRD & clickable prototype",
  },
  {
    step: "03",
    title: "Guild Sprints",
    window: "Months 03–04 · Weekly Labs",
    status: "PLANNED",
    summary:
      "Hands-on weekend buildathons across all four guilds—shipping APIs, AI agents, UI systems, and cloud deployments.",
    deliverable: "Deployed live URL + architecture post-mortem",
  },
  {
    step: "04",
    title: "Flagship Hackathon",
    window: "Month 05 · 36-Hour Sprint",
    status: "FINALE",
    summary:
      "HWI × AIKTC National Hackathon—36 hours of live building, mentor checkpoints, demo day judging, and verified records.",
    deliverable: "Demo Day pitch & verified chapter credential",
  },
];

export const ORGANIZER_TEAM: ArcListItem[] = [
  {
    title: "Aman Antuley",
    subtitle: "Kamdimag · Chapter Lead",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrAQ7Rf5sxl6w6jnvOZcF6NbgpZf44_sjJQgk3BfCTwqqyjkn7_udh43O-LNrrUsGMg_jyYFtgmSRCqxkwZVW8YnLM6IOuPoYyqJji3ne5isBwiU25GnXxkHnXQT8d5dJJ4_p3v3YCfh4uCkk36hM9E_lrhQBjtThJo6iF_lOFZmYa43-TgllY_VFMT_nWipUk3x9Kfq9tdnsWURw8l4IT8bLP0zEOF1e6RVaV7bknzk4M_0aOEUS9M4ZQ",
    alt: "Aman Antuley",
    socials: {
      github: "#github-aman",
      linkedin: "#linkedin-aman",
      email: "mailto:aman@example.com",
    },
  },
  {
    title: "Maya Lin",
    subtitle: "Pixel & Motion Lead",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80",
    alt: "Maya Lin",
    socials: {
      github: "#github-maya",
      linkedin: "#linkedin-maya",
      email: "mailto:maya@example.com",
    },
  },
  {
    title: "Marcus Vance",
    subtitle: "Tech Pirates Lead",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80",
    alt: "Marcus Vance",
    socials: {
      github: "#github-marcus",
      linkedin: "#linkedin-marcus",
      email: "mailto:marcus@example.com",
    },
  },
  {
    title: "Elena Rostova",
    subtitle: "Neural Forge Lead",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=700&q=80",
    alt: "Elena Rostova",
    socials: {
      github: "#github-elena",
      linkedin: "#linkedin-elena",
      email: "mailto:elena@example.com",
    },
  },
  {
    title: "Devon Brooks",
    subtitle: "Cloud & Cyber Lead",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=80",
    alt: "Devon Brooks",
    socials: {
      github: "#github-devon",
      linkedin: "#linkedin-devon",
      email: "mailto:devon@example.com",
    },
  },
];

export const OPEN_COHORT_SLOTS: OpenCohortSlot[] = [
  { slot: "SLOT 01", role: "Core Coordinator", guild: "Chapter Ops" },
  { slot: "SLOT 02", role: "Systems Mentor", guild: "Tech Pirates" },
  { slot: "SLOT 03", role: "ML Research Lead", guild: "Neural Forge" },
  { slot: "SLOT 04", role: "Design & Motion", guild: "Pixel & Motion" },
];

export const CHAPTER_RECORDS: Record<string, string> = {
  "HWI-2026-001": "Verified · Cohort 2026–27 Chapter Charter Pass · Active",
  "AIKTC-TP-04": "Verified · Tech Pirates Practice Guild · New Panvel",
  "AIKTC-NF-02": "Verified · Neural Forge AI Guild · New Panvel",
};

export const CHAPTER_FAQS: FaqItem[] = [
  {
    q: "What is HWI × AIKTC?",
    a: "HWI × AIKTC is the official Hack With India student chapter at Anjuman-I-Islam's Kalsekar Technical Campus, New Panvel—built around weekly practice guilds, open-source sprints, and national hackathons.",
  },
  {
    q: "Who can join the Practice Guilds?",
    a: "Students from any department and year at AIKTC—from first-year beginners writing their first React component to experienced hackathon builders.",
  },
  {
    q: "Is there any registration fee?",
    a: "No. All Hack With India community hackathons, guild workshops, and campus buildathons are completely free for students.",
  },
  {
    q: "How do I apply for the Open Cohort '26–27 team slots?",
    a: "Attend Orientation or submit a shipped project/PR to the chapter repo during Month 01 to be considered for open guild & coordinator roles.",
  },
];

export const CLUB_PROJECTS: ProjectIdeaItem[] = [
  {
    id: "campuspulse-ai",
    title: "CampusPulse AI",
    category: "AI & Agents",
    status: "SHIPPED",
    guild: "Neural Forge",
    summary:
      "Multi-agent campus assistant indexing AIKTC timetables, exam circulars, and lab syllabi with sub-second citation retrieval.",
    architecture: "Hybrid BM25 + dense vector index with streaming React UI and role-scoped citations.",
    stack: ["Python", "FastAPI", "RAG", "React"],
    span: "wide",
  },
  {
    id: "codesync-panvel",
    title: "CodeSync Panvel",
    category: "Full-Stack",
    status: "SPRINTING",
    guild: "Tech Pirates",
    summary:
      "Real-time collaborative whiteboard and pair-programming room built for 36-hour hackathon squads.",
    architecture: "CRDT state sync over WebSockets with ephemeral room persistence.",
    stack: ["TypeScript", "WebSockets", "Yjs", "Tailwind"],
  },
  {
    id: "kalsekar-cli",
    title: "aiktc-init CLI",
    category: "Open Source",
    status: "SHIPPED",
    guild: "Cloud & Cyber",
    summary:
      "One-command starter scaffolder pre-wired with TypeScript, Dockerfiles, and CI checks for hackathon teams.",
    architecture: "Zero-dependency Node CLI publishing templates from chapter GitHub registry.",
    stack: ["Node.js", "Docker", "GitHub Actions"],
  },
  {
    id: "arclist-kit",
    title: "ArcList UI Kit",
    category: "Open Source",
    status: "IDEATION",
    guild: "Pixel & Motion",
    summary:
      "Reusable radial-wheel & inertia-driven showcase primitives extracted from our chapter site.",
    architecture: "RAF exponential damping engine paired with scrubbed CSS filter/clip-path transitions.",
    stack: ["React", "GSAP", "Tailwind", "TS"],
    span: "wide",
  },
];
