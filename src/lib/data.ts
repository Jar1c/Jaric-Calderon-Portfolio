// ============================================================
// LAHAT NG CONTENT NG PORTFOLIO NASA DITO — dito ka lang mag-edit
// ============================================================

export const profile = {
  name: "Jaric Calderon",
  shortName: "Jaric",
  initials: "JC",
  role: "4th-year BS Information Technology student",
  location: "Caloocan City, Philippines",
  email: "mosjaric@gmail.com",
  phone: "09483317782",
  photo: "/profile.png",
  resume: "/Jaric_Calderon_OJT_Resume_IT.pdf",

  intro:
    "I'm a 4th-year BSIT student at Global Reciprocal College. I troubleshoot computers and home networks for family and neighbors — and I'm looking for an OJT in networking or IT support.",

  subIntro:
    "Fast learner, detail-oriented, and comfortable working with people who just need their PC to work again.",

  // Social links — click para bumukas sa profile mo
  socials: [
    { label: "github", href: "https://github.com/Jar1c" },
    { label: "linkedin", href: "https://www.linkedin.com/in/calderon-jaric-mosley-s-0535903b2/" },
    { label: "instagram", href: "https://www.instagram.com/hakunaa.aa/" },
    { label: "email", href: "mailto:mosjaric@gmail.com" },
  ],

  pills: [
    "Open to OJT · 2026",
    "Cisco Certified",
    "Top 10 AI Hackathon",
  ],

  stats: [
    { value: "6+ yrs", label: "hands-on PC & network troubleshooting" },
    { value: "Top 10", label: "AI hackathon finisher, 2025" },
    { value: "Cisco", label: "Hardware & Upgrade Support certified" },
  ],
};

export const projects = [
  {
    number: "#1",
    badge: "Top 10 · Hackathon 2025",
    badgeTone: "amber" as const,
    title: "AI-Integrated System",
    description:
      "Built a working AI-integrated system with my team under a strict time limit. Quick troubleshooting and fast adaptation when requirements changed mid-build.",
    tags: ["AI Integration", "Teamwork", "Delivery under pressure"],
    href: "#",
  },
  {
    number: "#2",
    badge: "This site",
    badgeTone: "emerald" as const,
    title: "Student Portfolio Website",
    description:
      "My personal portfolio, designed and built from scratch with Next.js, TypeScript, and Tailwind CSS — the site you're reading right now.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    href: "#",
  },
  {
    number: "#3",
    badge: "Placeholder",
    badgeTone: "stone" as const,
    title: "School Project / Capstone",
    description:
      "[Ilalagay dito ang details ng capstone o school project mo — bigay mo sa akin ang info at pupunan ko ito.]",
    tags: ["TODO"],
    href: "#",
    placeholder: true,
  },
];

export const experiences = [
  {
    period: "2020 – Present",
    title: "Computer & Network Troubleshooter",
    org: "Self-initiated · Family & neighbors · Caloocan City",
    highlights: [
      "Diagnose and resolve common computer issues — slow performance, virus/malware infections, and software errors.",
      "Set up, configure, and troubleshoot home Wi-Fi/router connections and fix basic network connectivity problems.",
      "Perform OS installation/reinstallation (Windows/Linux), driver updates, and software and printer setup.",
      "Clean and optimize hardware components (RAM, hard drives, cooling fans) to fix overheating and performance issues.",
      "Explain problems and fixes in simple, easy-to-understand terms to non-technical users — earning trust and repeat requests for help.",
    ],
  },
  {
    period: "2025",
    title: "Hackathon Participant — AI-Integrated System",
    org: "Team project · Finished in the Top 10",
    highlights: [
      "Collaborated with a team to design and build a working AI-integrated system within a strict time limit.",
      "Practiced quick troubleshooting and problem-solving while working under pressure and tight deadlines.",
      "Strengthened communication and teamwork skills while adapting to changing project requirements.",
    ],
  },
];

export const skillGroups = [
  {
    category: "Hardware & Software",
    skills: [
      "Hardware & software troubleshooting",
      "PC assembly, cleaning & maintenance",
      "Operating system installation (Windows/Linux)",
      "Driver & software installation",
      "Virus & malware removal",
      "Printer setup, configuration & repair",
      "Basic data backup & recovery",
    ],
  },
  {
    category: "Networking",
    skills: [
      "Basic networking concepts",
      "Home Wi-Fi / router setup & troubleshooting",
      "Network connectivity diagnosis",
    ],
  },
  {
    category: "AI & Automation",
    skills: [
      "AI coding agents (OpenCode)",
      "Prompt engineering & AI-assisted workflows",
      "AI skill files (.md) for guiding agents",
      "Building AI-integrated systems",
    ],
  },
  {
    category: "Tools & Workplace",
    skills: [
      "MS Office (Word, Excel, PowerPoint)",
      "Customer service & technical support communication",
      "Teamwork & working well under pressure",
      "Problem-solving & attention to detail",
    ],
  },
];

export const education = [
  {
    period: "2023 – Present",
    degree: "Bachelor of Science in Information Technology",
    school: "Global Reciprocal College",
    note: "4th Year · Looking for OJT in Networking / IT Support",
  },
  {
    period: "2020 – 2023",
    degree: "Senior High School — ICT Strand",
    school: "AMA Computer College, Caloocan",
    note: "Information and Communications Technology",
  },
];

export const achievements = [
  {
    year: "2025",
    title: "Top 10 — AI Hackathon",
    description:
      "Finished in the top 10 by delivering a working AI-integrated system under time pressure.",
    highlight: true,
  },
];

export const certifications = [
  {
    title: "Hardware and Upgrade Support",
    issuer: "Cisco Networking Academy",
    date: "July 2026",
    // Public verification link (Credly) — accessible kahit kanino, walang login needed
    verifyUrl: "https://www.credly.com/badges/1cd28a82-073d-45a6-bd8d-ceca0557e022",
  },
];
