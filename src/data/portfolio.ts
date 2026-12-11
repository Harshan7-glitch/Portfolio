export const profile = {
  name: "Harshan Gokul D",
  initial: "H",
  statusBadge: "Open to AI/ML & Software Internships",
  heroPhrases: [
    "an AI/ML engineering student",
    "a software developer",
    "an enthusiastic athlete",
    "a certified event coordinator",
  ],
  portraitImage: "/images/harshan-portrait.webp",
  portraitSlides: [
    { src: "/images/harshan-portrait.webp", alt: "Harshan Gokul D" },
    { src: "/images/harshan-pool.webp", alt: "Harshan Gokul D at the snooker table" },
  ],
  tagline: "Applied AI, anomaly detection, heuristic search, and full-stack software.",
  aboutIntro:
    "I’m a Computer Science and Engineering (AI & ML) undergraduate at Vel Tech High Tech Engineering College in Chennai, focused on applied machine learning, intelligent web applications, and leading collaborative student initiatives.",
  email: "harshandinesh269@gmail.com",
  phone: "9150463598",
  location: "Chennai, India",
  github: "https://github.com/Harshan7-glitch",
  linkedin: "https://www.linkedin.com/in/harshan-gokul-d-063882455",
  profentialUrl:
    "https://mywallet.profential.com/credentials/public-view/Certificate/assertion/e0316ec9-3ce2-4a37-0df4-08df2463062c",
  institution: "Vel Tech High Tech Dr. Rangarajan Dr. Sakunthala Engineering College",
  department:
    "B.E. Computer Science and Engineering (Artificial Intelligence and Machine Learning)",
  studentId: "VH15128",
};

export const aboutPillars = [
  {
    title: "Applied AI & Anomaly Detection",
    description:
      "Completed an AI/ML internship at Edufyi Tech Solutions building an Anomaly Detection capstone, alongside Gemini-powered apps like MindSignal AI and Tacticalens.",
  },
  {
    title: "Full-Stack & Heuristic Systems",
    description:
      "Built TypeScript and React interfaces, an optimal Python A* 8-Puzzle solver cutting node expansions by 98.9%, and core object-oriented Java systems.",
  },
  {
    title: "Leadership & Hackathons",
    description:
      "Recognized with a Profential Event Coordination credential, won Best Idea Presentation at i-SIH 2025, and competed across 4+ hackathons and technical symposiums.",
  },
];

export const academicHighlights = [
  { value: "2025 – 2029", label: "B.E. CSE (AI & ML) Track" },
  { value: "2nd Year", label: "Current Standing · VH15128" },
  { value: "IITM & Cisco", label: "Certified Data Science & AI" },
];

export const leadershipCredential = {
  title: "Event Coordination Certificate",
  issuer: "Profential Learner Wallet · Verified Digital Assertion",
  role: "Event Coordinator",
  url: profile.profentialUrl,
  summary:
    "Verified leadership credential recognizing hands-on event coordination—managing schedules, cross-functional student teams, participant workflows, and live execution.",
  skills: [
    "Team Leadership & Delegation",
    "End-to-End Event Planning",
    "Cross-Team Communication",
    "Real-Time Issue Resolution",
    "Stakeholder Coordination",
    "Time & Logistics Management",
  ],
};

export interface EventSkillItem {
  event: string;
  organizer: string;
  date: string;
  roleOrFocus: string;
  skillsLearned: string[];
  certificateUrl: string;
}

export const eventSkills: EventSkillItem[] = [
  {
    event: "Internal Smart India Hackathon (i-SIH 2025)",
    organizer: "IIC · Vel Tech High Tech",
    date: "25 Sep 2025",
    roleOrFocus: "Best Idea Presentation Award — AI Smart Traffic Management",
    skillsLearned: [
      "Problem Framing & Ideation",
      "Technical Pitching & Storytelling",
      "Smart Mobility System Design",
    ],
    certificateUrl: "/certificates/i-sih-2025-best-idea-award.pdf",
  },
  {
    event: "24-Hour Internal Smart India Hackathon 2026",
    organizer: "IIC · Vel Tech High Tech",
    date: "11–12 Sep 2026",
    roleOrFocus: "24-Hour Rapid Prototyping Sprint",
    skillsLearned: [
      "Sprint Execution Under Deadlines",
      "Team Collaboration & Role Splitting",
      "Rapid MVP Architecture",
    ],
    certificateUrl: "/certificates/i-sih-2026-hackathon.pdf",
  },
  {
    event: "SIGNAL SHIFT 2K26 & Hack Fusion 2026",
    organizer: "SIMATS Engineering · Chennai Institute of Technology",
    date: "Aug 2026",
    roleOrFocus: "National & Inter-Collegiate Hackathons",
    skillsLearned: [
      "Cross-Campus Competitive Benchmarking",
      "Live Demo & Jury Q&A",
      "Adaptive Debugging Under Pressure",
    ],
    certificateUrl: "/certificates/simats-signal-shift-2k26.pdf",
  },
  {
    event: "CREVANTE 2K26 — Best Manager & E-Sports",
    organizer: "Dept. of Management Studies · Vel Tech High Tech",
    date: "25–26 Feb 2026",
    roleOrFocus: "National Level Intercollegiate Management Meet",
    skillsLearned: [
      "Strategic Decision Making",
      "Resource & Risk Management",
      "Composure & Team Synergy",
    ],
    certificateUrl: "/certificates/crevante-2k26-best-manager.pdf",
  },
  {
    event: "Zephoria'25 & National Science Day 2026",
    organizer: "Vel Tech High Tech (CSE AI&ML · Science & Humanities)",
    date: "Sep 2025 · Feb 2026",
    roleOrFocus: "Web Development Project Presentation & Eco Touch",
    skillsLearned: [
      "Technical Project Exposition",
      "Sustainability-Focused Ideation",
      "Audience Communication",
    ],
    certificateUrl: "/certificates/zephoria-25-web-development.pdf",
  },
  {
    event: "Industrial Visit — Retech Lasers Pvt. Ltd.",
    organizer: "Retech Lasers Pvt. Ltd., Chennai",
    date: "06 Mar 2026",
    roleOrFocus: "Engineering Processes & Applied Technology Observation",
    skillsLearned: [
      "Industry Workflow Awareness",
      "Bridging Theory to Manufacturing",
      "Technical Team Interaction",
    ],
    certificateUrl: "/certificates/retech-lasers-industrial-visit.pdf",
  },
];

export interface SkillGroup {
  category: string;
  items: string[];
}

export const skillCategories: SkillGroup[] = [
  {
    category: "Languages",
    items: ["Python", "TypeScript", "Java", "MATLAB"],
  },
  {
    category: "AI, ML & Data Science",
    items: [
      "Anomaly Detection",
      "Deep Learning",
      "Machine Learning",
      "Heuristic Search (A*)",
      "Image Processing",
      "Gemini API",
    ],
  },
  {
    category: "Web, Simulation & Engineering",
    items: [
      "React",
      "TanStack Start",
      "Three.js / R3F",
      "Tailwind CSS",
      "Simulink",
      "Simscape",
      "MATLAB Coder",
      "Git & Vercel",
    ],
  },
  {
    category: "Leadership & Event-Honed Skills",
    items: [
      "Event Coordination",
      "Team Leadership",
      "Technical Pitching",
      "24h Sprint Execution",
      "Strategic Decision Making",
      "Cross-Team Communication",
    ],
  },
];

export interface GalaxyNode {
  label: string;
  group: "AI & ML" | "Development" | "Simulation" | "Leadership";
}

export const galaxySkills: GalaxyNode[] = [
  { label: "Python", group: "AI & ML" },
  { label: "Anomaly Detection", group: "AI & ML" },
  { label: "Deep Learning", group: "AI & ML" },
  { label: "Machine Learning", group: "AI & ML" },
  { label: "A* Heuristics", group: "AI & ML" },
  { label: "Image Processing", group: "AI & ML" },
  { label: "Gemini API", group: "AI & ML" },
  { label: "TypeScript", group: "Development" },
  { label: "React", group: "Development" },
  { label: "Three.js", group: "Development" },
  { label: "Java OOP", group: "Development" },
  { label: "TanStack Start", group: "Development" },
  { label: "MATLAB", group: "Simulation" },
  { label: "Simulink", group: "Simulation" },
  { label: "Simscape", group: "Simulation" },
  { label: "MATLAB Coder", group: "Simulation" },
  { label: "Event Coordination", group: "Leadership" },
  { label: "Technical Pitching", group: "Leadership" },
  { label: "Team Leadership", group: "Leadership" },
  { label: "Sprint Prototyping", group: "Leadership" },
];

export interface ProjectItem {
  category: string;
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
  certificateUrl?: string;
}

export const projects: ProjectItem[] = [
  {
    category: "Applied AI · Live App",
    title: "MindSignal AI",
    description:
      "AI-powered emotion and mood analyzer detecting stress, anxiety, and depression with GoEmotions classification, mood tracking dashboard, and an encrypted therapist portal.",
    tags: ["TypeScript", "Gemini API", "GoEmotions", "AI"],
    liveUrl: "https://mindsignal-ai.vercel.app",
    repoUrl: "https://github.com/Harshan7-glitch/mindsignal-ai",
  },
  {
    category: "Multimodal AI · Live App",
    title: "Tacticalens",
    description:
      "Real-time AI football tactical analyzer featuring multimodal match video analysis, digital twin pitch tracking, formation break detection, and offside intelligence.",
    tags: ["TypeScript", "Multimodal AI", "Gemini API"],
    liveUrl: "https://football-analysis-ruby.vercel.app",
    repoUrl: "https://github.com/Harshan7-glitch/football-analysis",
  },
  {
    category: "Algorithmic AI · Python",
    title: "8-Puzzle A* Search Solver",
    description:
      "Optimal 8-Puzzle solver comparing Misplaced Tiles, Manhattan Distance, and Linear Conflict heuristics — cutting node expansions by up to 98.9% at depth 24 with SVG benchmarks.",
    tags: ["Python", "A* Search", "Heuristics", "Matplotlib"],
    repoUrl: "https://github.com/Harshan7-glitch/8-puzzle-solver",
  },
  {
    category: "Internship Capstone · Edufyi",
    title: "Anomaly Detection System",
    description:
      "End-to-end anomaly detection project engineered during a 2-month AI/ML internship at Edufyi Tech Solutions (Apr–Jun 2026).",
    tags: ["AI / ML", "Anomaly Detection", "Python"],
    certificateUrl: "/certificates/edufyi-anomaly-detection-project.pdf",
  },
  {
    category: "i-SIH 2025 · Best Idea Award",
    title: "AI Smart Traffic Management",
    description:
      "AI-based smart traffic optimization architecture awarded Best Idea Presentation at the Internal Smart India Hackathon (i-SIH 2025) at Vel Tech High Tech.",
    tags: ["AI", "Smart Mobility", "i-SIH 2025"],
    certificateUrl: "/certificates/i-sih-2025-best-idea-award.pdf",
  },
  {
    category: "Core Java · OOP",
    title: "Java OOP Systems",
    description:
      "Object-oriented Java implementations covering inheritance, polymorphism, method overriding, abstract classes, and boundary exception handling.",
    tags: ["Java", "OOP", "Polymorphism"],
    repoUrl: "https://github.com/Harshan7-glitch/harshan-oops-assignment1",
  },
];

export type CertificateFilter =
  "All" | "Internship & AI" | "MathWorks" | "Hackathons & Events" | "Leadership & Courses";

export const certificateFilters: CertificateFilter[] = [
  "All",
  "Internship & AI",
  "Hackathons & Events",
  "Leadership & Courses",
  "MathWorks",
];

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: Exclude<CertificateFilter, "All">;
  badge: string;
  url: string;
  previewImage?: string;
}

export const certificates: CertificateItem[] = [
  {
    id: "profential-event-coordination",
    title: "Event Coordination Certificate",
    issuer: "Profential Learner Wallet · Leadership",
    date: "Verified Online",
    category: "Leadership & Courses",
    badge: "Leadership",
    url: profile.profentialUrl,
  },
  {
    id: "edufyi-internship",
    title: "AIML Internship Completion",
    issuer: "Edufyi Tech Solutions",
    date: "01 Apr – 01 Jun 2026",
    category: "Internship & AI",
    badge: "Internship",
    url: "/certificates/edufyi-aiml-internship.pdf",
    previewImage: "/certificates/previews/edufyi-aiml-internship.webp",
  },
  {
    id: "edufyi-project",
    title: "Project Completion — Anomaly Detection",
    issuer: "Edufyi Tech Solutions",
    date: "01 Apr – 01 Jun 2026",
    category: "Internship & AI",
    badge: "Project",
    url: "/certificates/edufyi-anomaly-detection-project.pdf",
    previewImage: "/certificates/previews/edufyi-anomaly-detection-project.webp",
  },
  {
    id: "edufyi-course",
    title: "AIML Course Completion",
    issuer: "Edufyi Tech Solutions",
    date: "01 Apr – 01 Jun 2026",
    category: "Internship & AI",
    badge: "Course",
    url: "/certificates/edufyi-aiml-course.pdf",
    previewImage: "/certificates/previews/edufyi-aiml-course.webp",
  },
  {
    id: "iitm-ds-ai",
    title: "8-Week Data Science & AI Certification",
    issuer: "IIT Madras (CODE · School Connect)",
    date: "October 2024",
    category: "Internship & AI",
    badge: "IIT Madras",
    url: "/certificates/iitm-data-science-ai.pdf",
    previewImage: "/certificates/previews/iitm-data-science-ai.webp",
  },
  {
    id: "cisco-ds-python",
    title: "Data Science Essentials with Python",
    issuer: "Cisco Networking Academy",
    date: "29 Sep 2026",
    category: "Internship & AI",
    badge: "Cisco",
    url: "/certificates/cisco-data-science-essentials-python.pdf",
    previewImage: "/certificates/previews/cisco-data-science-essentials-python.webp",
  },
  {
    id: "scaler-java",
    title: "Java Course — Mastering the Fundamentals",
    issuer: "Scaler Topics (86 Videos · 12 Modules · 9 Challenges)",
    date: "16 Oct 2026",
    category: "Leadership & Courses",
    badge: "Excellence",
    url: "/certificates/scaler-java-fundamentals.pdf",
    previewImage: "/certificates/previews/scaler-java-fundamentals.webp",
  },
  {
    id: "isih-2025",
    title: "Best Idea Presentation — i-SIH 2025",
    issuer: "Vel Tech High Tech · IIC",
    date: "25 Sep 2025",
    category: "Hackathons & Events",
    badge: "Award Winner",
    url: "/certificates/i-sih-2025-best-idea-award.pdf",
    previewImage: "/certificates/previews/i-sih-2025-best-idea-award.webp",
  },
  {
    id: "isih-2026",
    title: "24 Hours Internal Smart India Hackathon 2026",
    issuer: "Vel Tech High Tech · IIC",
    date: "11–12 Sep 2026",
    category: "Hackathons & Events",
    badge: "24h Hackathon",
    url: "/certificates/i-sih-2026-hackathon.pdf",
    previewImage: "/certificates/previews/i-sih-2026-hackathon.webp",
  },
  {
    id: "signal-shift-2k26",
    title: "SIGNAL SHIFT 2K26 — National Hackathon",
    issuer: "SIMATS Engineering, Chennai",
    date: "27 Aug 2026",
    category: "Hackathons & Events",
    badge: "Hackathon",
    url: "/certificates/simats-signal-shift-2k26.pdf",
    previewImage: "/certificates/previews/simats-signal-shift-2k26.webp",
  },
  {
    id: "hack-fusion-2026",
    title: "Hack Fusion 2026",
    issuer: "Chennai Institute of Technology · Unstop",
    date: "2026",
    category: "Hackathons & Events",
    badge: "Hackathon",
    url: "/certificates/cit-hack-fusion-2026.pdf",
    previewImage: "/certificates/previews/cit-hack-fusion-2026.webp",
  },
  {
    id: "zephoria-25",
    title: "Zephoria'25 — Web Development Presentation",
    issuer: "Dept. of CSE (AI & ML) · Vel Tech High Tech",
    date: "26 Sep 2025",
    category: "Hackathons & Events",
    badge: "Symposium",
    url: "/certificates/zephoria-25-web-development.pdf",
    previewImage: "/certificates/previews/zephoria-25-web-development.webp",
  },
  {
    id: "science-day-2026",
    title: "National Science Day 2026 (Eco Touch)",
    issuer: "Vel Tech High Tech",
    date: "27 Feb 2026",
    category: "Hackathons & Events",
    badge: "Expo",
    url: "/certificates/national-science-day-2026.pdf",
    previewImage: "/certificates/previews/national-science-day-2026.webp",
  },
  {
    id: "crevante-best-manager",
    title: "CREVANTE 2K26 — Best Manager",
    issuer: "Vel Tech High Tech · National Management Meet",
    date: "25–26 Feb 2026",
    category: "Hackathons & Events",
    badge: "Management",
    url: "/certificates/crevante-2k26-best-manager.pdf",
    previewImage: "/certificates/previews/crevante-2k26-best-manager.webp",
  },
  {
    id: "crevante-esports",
    title: "CREVANTE 2K26 — E-Sports",
    issuer: "Vel Tech High Tech · National Management Meet",
    date: "25–26 Feb 2026",
    category: "Hackathons & Events",
    badge: "Meet",
    url: "/certificates/crevante-2k26-esports.pdf",
    previewImage: "/certificates/previews/crevante-2k26-esports.webp",
  },
  {
    id: "retech-iv",
    title: "Industrial Visit — Retech Lasers Pvt. Ltd.",
    issuer: "Retech Lasers Pvt. Ltd., Chennai",
    date: "06 Mar 2026",
    category: "Internship & AI",
    badge: "Industrial Visit",
    url: "/certificates/retech-lasers-industrial-visit.pdf",
    previewImage: "/certificates/previews/retech-lasers-industrial-visit.webp",
  },
  {
    id: "mw-matlab",
    title: "MATLAB Onramp",
    issuer: "MathWorks Training Services",
    date: "17 Nov 2025",
    category: "MathWorks",
    badge: "100%",
    url: "/certificates/mathworks-matlab-onramp.pdf",
    previewImage: "/certificates/previews/mathworks-matlab-onramp.webp",
  },
  {
    id: "mw-vectors",
    title: "Calculations with Vectors and Matrices",
    issuer: "MathWorks Training Services",
    date: "24 Nov 2025",
    category: "MathWorks",
    badge: "100%",
    url: "/certificates/mathworks-vectors-matrices.pdf",
    previewImage: "/certificates/previews/mathworks-vectors-matrices.webp",
  },
  {
    id: "mw-ml",
    title: "Machine Learning Onramp",
    issuer: "MathWorks Training Services",
    date: "24 Nov 2025",
    category: "MathWorks",
    badge: "100%",
    url: "/certificates/mathworks-machine-learning-onramp.pdf",
    previewImage: "/certificates/previews/mathworks-machine-learning-onramp.webp",
  },
  {
    id: "mw-simulink",
    title: "Simulink Onramp",
    issuer: "MathWorks Training Services",
    date: "24 Nov 2025",
    category: "MathWorks",
    badge: "100%",
    url: "/certificates/mathworks-simulink-onramp.pdf",
    previewImage: "/certificates/previews/mathworks-simulink-onramp.webp",
  },
  {
    id: "mw-dl",
    title: "Deep Learning Onramp",
    issuer: "MathWorks Training Services",
    date: "07 May 2026",
    category: "MathWorks",
    badge: "100%",
    url: "/certificates/mathworks-deep-learning-onramp.pdf",
    previewImage: "/certificates/previews/mathworks-deep-learning-onramp.webp",
  },
  {
    id: "mw-simscape",
    title: "Simscape Onramp",
    issuer: "MathWorks Training Services",
    date: "07 May 2026",
    category: "MathWorks",
    badge: "100%",
    url: "/certificates/mathworks-simscape-onramp.pdf",
    previewImage: "/certificates/previews/mathworks-simscape-onramp.webp",
  },
  {
    id: "mw-coder",
    title: "MATLAB Coder Onramp",
    issuer: "MathWorks Training Services",
    date: "01 Jun 2026",
    category: "MathWorks",
    badge: "100%",
    url: "/certificates/mathworks-matlab-coder-onramp.pdf",
    previewImage: "/certificates/previews/mathworks-matlab-coder-onramp.webp",
  },
  {
    id: "mw-image",
    title: "Image Processing Onramp",
    issuer: "MathWorks Training Services",
    date: "01 Jun 2026",
    category: "MathWorks",
    badge: "100%",
    url: "/certificates/mathworks-image-processing-onramp.pdf",
    previewImage: "/certificates/previews/mathworks-image-processing-onramp.webp",
  },
];

export const awards = [
  {
    badge: "Best Idea Presentation Award",
    year: "2025",
    title: "Internal Smart India Hackathon (i-SIH 2025)",
    detail:
      "AI-Based Smart Traffic Management System · Organized by IIC, Vel Tech High Tech · September 25, 2025",
    previewImage: "/certificates/previews/i-sih-2025-best-idea-award.webp",
    url: "/certificates/i-sih-2025-best-idea-award.pdf",
    cta: "View Certificate PDF",
  },
  {
    badge: "Certificate of Excellence",
    year: "2026",
    title: "Java Course — Mastering the Fundamentals",
    detail:
      "Scaler Topics · Completed 86 Video Tutorials, 12 Modules, and 9 Coding Challenges · October 16, 2026",
    previewImage: "/certificates/previews/scaler-java-fundamentals.webp",
    url: "/certificates/scaler-java-fundamentals.pdf",
    cta: "View Certificate PDF",
  },
  {
    badge: "100% Completion · 8 Tracks",
    year: "2025–2026",
    title: "MathWorks MATLAB & Simulink Suite",
    detail:
      "100% completion across MATLAB, Machine Learning, Deep Learning, Image Processing, Simulink, Simscape, MATLAB Coder, and Vectors & Matrices.",
    previewImage: "/certificates/previews/mathworks-deep-learning-onramp.webp",
    url: "/certificates/mathworks-deep-learning-onramp.pdf",
    cta: "View Deep Learning PDF",
  },
  {
    badge: "Verified Leadership Credential",
    year: "2026",
    title: "Event Coordination — Profential Learner Wallet",
    detail:
      "Recognized for planning, cross-team leadership, and live event coordination across student programs.",
    url: profile.profentialUrl,
    cta: "Verify on Profential",
    fullWidth: true,
  },
];

export const timelineItems = [
  {
    date: "Oct 2024",
    title: "Data Science & AI · IIT Madras CODE",
    description:
      "Completed the 8-week Data Science and AI certification under IIT Madras School Connect while at Shri Natesan Vidyasala MHSS, Chennai.",
    href: "/certificates/iitm-data-science-ai.pdf",
    linkLabel: "View certificate",
  },
  {
    date: "2025",
    title: "Started B.E. CSE (AI & ML) · Vel Tech High Tech",
    description:
      "Enrolled in Computer Science and Engineering (Artificial Intelligence & Machine Learning), expected to graduate in 2029.",
  },
  {
    date: "Sep 2025",
    title: "Best Idea Award · i-SIH 2025 & Zephoria'25",
    description:
      "Won Best Idea Presentation at i-SIH 2025 for AI Smart Traffic Management and presented a Web Development project at Zephoria'25.",
    href: "/certificates/i-sih-2025-best-idea-award.pdf",
    linkLabel: "View award",
  },
  {
    date: "Nov 2025 – Jun 2026",
    title: "8 MathWorks Specializations (100%)",
    description:
      "Completed 8 self-paced MathWorks Training Services courses spanning MATLAB, Simulink, Simscape, ML, Deep Learning, Image Processing, and MATLAB Coder.",
    href: "/certificates/mathworks-machine-learning-onramp.pdf",
    linkLabel: "View ML certificate",
  },
  {
    date: "Apr 1 – Jun 1, 2026",
    title: "AI/ML Internship · Edufyi Tech Solutions",
    description:
      "Completed a 2-month AI/ML internship, course track, and capstone project on Anomaly Detection.",
    href: "/certificates/edufyi-aiml-internship.pdf",
    linkLabel: "View internship certificate",
  },
  {
    date: "Aug – Oct 2026",
    title: "Hackathons, Cisco Python & Scaler Java",
    description:
      "Competed in SIGNAL SHIFT 2K26 (SIMATS), 24h i-SIH 2026, and Hack Fusion 2026 (CIT); earned Cisco Data Science Essentials with Python and Scaler Java Excellence.",
    href: "/certificates/cisco-data-science-essentials-python.pdf",
    linkLabel: "View Cisco certificate",
  },
];
