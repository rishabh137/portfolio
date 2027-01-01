import codexImg from "../components/images/codex.png";
import talkwaveImg from "../components/images/talkwave.png";
import recipeverseImg from "../components/images/recipeverse.png";
import profileImg from "../components/images/profile-new.jpg";
import resumePdf from "../components/images/Rishabh_Raj.pdf";

export const profile = {
  name: "Rishabh Raj",
  firstName: "Rishabh",
  initials: "RR",
  role: "Full Stack Developer",
  specialization: "Backend & GenAI",
  headline: "Building resilient backends & GenAI-powered web platforms.",
  tagline: "Node.js · TypeScript · Python · PostgreSQL",
  location: "Chandigarh, India",
  availability: "Open to Backend & Full Stack roles",
  email: "rishabhraj13951@gmail.com",
  phone: "+91-7488261069",
  summary:
    "Backend-focused Full Stack Developer with 2 years of experience building hospitality SaaS platforms. Developed an LLM-powered booking chatbot, REST APIs, payment integrations and Redis-backed job queues using Node.js, TypeScript and PostgreSQL. Proficient in Python, FastAPI, React.js and Angular, with hands-on Generative AI integration experience.",
  currentRole: "Full Stack Developer @ Clerisy Solutions",
  currentPeriod: "Jan 2025 – Present",
  images: {
    portrait: profileImg,
    avatar: profileImg,
  },
  resumeUrl: resumePdf,
  resumeFileName: "Rishabh_Raj_Resume.pdf",
  socials: {
    github: "https://github.com/rishabh137",
    linkedin: "https://www.linkedin.com/in/rishabhi/",
    instagram: "https://www.instagram.com/rishabh_9462/",
    portfolio: "https://rishabh-portfolio.onrender.com",
  },
};

export const metrics = [
  {
    value: "2 yrs",
    label: "Software Experience",
    detail: "Hospitality SaaS & automation",
  },
  {
    value: "50%",
    label: "Faster Hotel Setup",
    detail: "Automated onboarding workflows",
  },
  {
    value: "70%",
    label: "Manual Effort Reduced",
    detail: "UpMate automation tool",
  },
  {
    value: "3",
    label: "Payment Gateways",
    detail: "Adyen, FreedomPay & Shift4",
  },
];

export const capabilities = [
  {
    icon: "server",
    title: "Backend & Distributed Systems",
    description:
      "Designing reliable REST APIs, webhooks, and Redis-backed Bull job queues with strong transaction consistency and observability via Kibana.",
    tags: ["Node.js", "TypeScript", "FastAPI", "Redis", "Bull"],
  },
  {
    icon: "sparkles",
    title: "Generative AI & LLM Apps",
    description:
      "Building practical AI features including natural-language hotel booking chatbots, prompt pipelines, RAG workflows, and vector search.",
    tags: ["LLMs", "OpenAI API", "Groq API", "RAG", "Embeddings"],
  },
  {
    icon: "shield",
    title: "Payments & Security",
    description:
      "Integrating multi-gateway payment flows with tokenization and verification, plus API rate limiting, CAPTCHA, and configurable CSP middleware.",
    tags: ["Adyen", "FreedomPay", "Shift4", "CSP", "JWT"],
  },
  {
    icon: "layers",
    title: "Full Stack & Real-Time Web",
    description:
      "Delivering responsive frontends and real-time collaborative systems using React, Angular, Socket.IO, WebRTC, and PostgreSQL/MongoDB.",
    tags: ["React.js", "Angular", "Socket.IO", "WebRTC", "PostgreSQL"],
  },
];

export const experience = [
  {
    role: "Full Stack Developer",
    company: "Clerisy Solutions",
    location: "Chandigarh, India",
    period: "Apr 2025 – Present",
    type: "Full-time",
    current: true,
    summary:
      "Core engineer across hospitality SaaS booking workflows, GenAI features, multi-gateway payments, and production reliability.",
    highlights: [
      {
        lead: "AI Booking Chatbot",
        text: "Developed an AI-powered chatbot that understands natural language booking queries, recommends suitable rooms based on travel dates, budget, occupancy and preferences, and assists with booking-related questions.",
      },
      {
        lead: "Backend APIs",
        text: "Developed and maintained backend REST APIs using Node.js, TypeScript, Express.js and PostgreSQL, supporting core hotel booking workflows and business operations.",
      },
      {
        lead: "Payment Integrations",
        text: "Integrated and enhanced 3 payment gateways (Adyen, FreedomPay and Shift4), handling payment verification, tokenization and transaction consistency.",
      },
      {
        lead: "Async Queues & Workers",
        text: "Developed and maintained Redis-backed Bull job queues and background workers, improving the reliability of asynchronous booking and reservation confirmations.",
      },
      {
        lead: "Production Debugging",
        text: "Resolved complex production issues involving API failures, race conditions, Redis state inconsistencies and payment verification using Kibana.",
      },
      {
        lead: "Security Hardening",
        text: "Implemented API rate limiting, CAPTCHA and a configurable Content Security Policy (CSP).",
      },
    ],
    stack: [
      "Node.js",
      "TypeScript",
      "Express.js",
      "PostgreSQL",
      "Redis",
      "Bull",
      "OpenAI / LLMs",
      "Adyen",
      "FreedomPay",
      "Shift4",
      "Kibana",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "Clerisy Solutions",
    location: "Chandigarh, India",
    period: "Jan 2025 – Mar 2025",
    type: "Internship",
    current: false,
    summary:
      "Built scheduled data synchronization jobs and internal automation tooling across the hospitality SaaS ecosystem.",
    highlights: [
      {
        lead: "PMS Synchronization",
        text: "Implemented a cron job to synchronize hotel data from the Property Management System (PMS) to the booking engine every 20 minutes.",
      },
      {
        lead: "UpMate Automation",
        text: "Built UpMate, an internal company tool using JavaScript and Selenium that organizes Upwork job listings by technology in Google Sheets, cutting manual effort by 70%.",
      },
    ],
    stack: ["JavaScript", "Node.js", "Cron Jobs", "Selenium", "Google Sheets API"],
  },
];

export const projects = [
  {
    id: "codex",
    title: "codeX",
    subtitle: "Real-Time Video & Collaborative Code Editor",
    period: "May 2025 – Jul 2025",
    category: "Real-Time",
    featured: true,
    image: codexImg,
    imageAlt: "codeX collaborative code editor and video conferencing interface",
    liveUrl: "https://codex-play.onrender.com/",
    githubUrl: null,
    description:
      "A collaborative code editor built for pair programming and live coding interviews with real-time editor synchronization, WebRTC video calls, and instant code execution.",
    highlights: [
      "Synchronized multi-user code edits in real time with Socket.IO",
      "Implemented peer-to-peer audio/video calls using WebRTC and PeerJS",
      "Integrated Judge0 API so participants can compile and run code directly inside the session",
      "Designed for low-latency pair programming and technical interviews",
    ],
    stack: ["React.js", "Node.js", "Socket.IO", "WebRTC", "PeerJS", "Judge0 API"],
  },
  {
    id: "talkwave",
    title: "Talkwave",
    subtitle: "Full-Stack Social Media Application",
    period: "Jun 2024 – Aug 2024",
    category: "Full Stack",
    featured: true,
    image: talkwaveImg,
    imageAlt: "Talkwave social media feed and mood-based content interface",
    liveUrl: "https://talk-wave.onrender.com",
    githubUrl: null,
    description:
      "A modern full-stack social platform featuring mood-based content feeds, user profiles, real-time notifications, follow graphs, and secure JWT-authenticated sessions.",
    highlights: [
      "Built end-to-end REST APIs with Node.js, Express.js, and MongoDB",
      "Managed server-state caching and optimistic updates using TanStack Query",
      "Implemented posts, mood-based content, user profiles, notifications, and follow/unfollow flows",
      "Secured routes and sessions with JWT authentication",
    ],
    stack: ["React.js", "TanStack Query", "Node.js", "Express.js", "MongoDB", "JWT"],
  },
  {
    id: "upmate",
    title: "UpMate",
    subtitle: "Internal Job Intelligence Automation Tool",
    period: "Jan 2025 – Mar 2025",
    category: "Automation",
    featured: true,
    image: null,
    visualType: "automation",
    liveUrl: null,
    githubUrl: null,
    description:
      "An internal automation tool built at Clerisy Solutions that extracts Upwork job listings, classifies them by technology stack, and populates structured Google Sheets - cutting manual effort by 70%.",
    highlights: [
      "Automated browser extraction pipelines using JavaScript and Selenium",
      "Categorized incoming listings dynamically by target technologies",
      "Synced organized records directly to shared Google Sheets for the team",
      "Reduced repetitive manual sorting and research effort by 70%",
    ],
    stack: ["JavaScript", "Selenium", "Node.js", "Google Sheets"],
    metricBadge: "70% effort saved",
  },
  {
    id: "recipeverse",
    title: "Recipeverse",
    subtitle: "Community Recipe Sharing Web App",
    period: "2024",
    category: "Full Stack",
    featured: false,
    image: recipeverseImg,
    imageAlt: "Recipeverse recipe browsing and search application",
    liveUrl: null,
    githubUrl: "https://github.com/rishabh137/recipeverse",
    description:
      "A clean full-stack recipe discovery and sharing application allowing users to publish recipes, browse ingredient lists, and search dishes seamlessly.",
    highlights: [
      "Searchable recipe catalog with rich card layouts and ingredient breakdowns",
      "Dedicated views for adding, managing, and viewing personal recipes",
      "Clean dark UI optimized for readability and quick cooking reference",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
  },
];

export const skillGroups = [
  {
    title: "Languages",
    icon: "code",
    items: ["JavaScript", "TypeScript", "Python", "Java", "SQL"],
  },
  {
    title: "Backend",
    icon: "server",
    items: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "Webhooks",
      "Bull",
      "Socket.IO",
      "WebRTC",
      "JWT Authentication",
    ],
  },
  {
    title: "AI & GenAI",
    icon: "sparkles",
    items: [
      "LLMs",
      "OpenAI API",
      "Groq API",
      "Prompt Engineering",
      "RAG",
      "Embeddings",
      "Vector Search",
    ],
  },
  {
    title: "Databases & Caching",
    icon: "database",
    items: ["PostgreSQL", "Redis", "MongoDB", "MySQL"],
  },
  {
    title: "Frontend",
    icon: "layout",
    items: ["React.js", "Angular", "RxJS", "HTML5", "CSS3"],
  },
  {
    title: "Tools & Observability",
    icon: "wrench",
    items: [
      "Git",
      "GitHub",
      "Postman",
      "Docker",
      "Kibana",
      "Playwright",
      "Selenium",
      "Google Tag Manager",
    ],
  },
];

export const education = [
  {
    degree: "Bachelor of Engineering",
    field: "Computer Science and Engineering",
    institution: "Sant Longowal Institute of Engineering and Technology",
    location: "Punjab, India",
    period: "Aug 2022 – Jun 2025",
  },
  {
    degree: "Diploma",
    field: "Computer Science and Engineering",
    institution: "Sant Longowal Institute of Engineering and Technology",
    location: "Punjab, India",
    period: "Aug 2019 – Jun 2022",
  },
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
