import type {
  QuietCertificationGroup,
  QuietEssay,
  QuietExperience,
  QuietLink,
  QuietProject,
} from "@/components/ui/quiet-portfolio-template";

export interface PortfolioHeroData {
  name: string;
  fullName: string;
  tagline: string;
  location: string;
  timeZone: string;
  email: string;
  avatar: string;
  status: string;
}

export const PORTFOLIO_HERO: PortfolioHeroData = {
  name: "Raffi",
  fullName: "Raffi Sya Dwi Razzaq",
  tagline:
    "Information Systems student building practical AI, machine learning, and data-driven business systems.",
  location: "Jakarta",
  timeZone: "Asia/Jakarta",
  email: "syadwirazzaq@gmail.com",
  avatar: "/images/avatar.jpg",
  status: "Open to internships & collaborations.",
};

export const PORTFOLIO_ABOUT =
  "I'm an Information Systems student interested in the intersection of Data, Artificial Intelligence, and Business. I enjoy exploring data, building machine learning solutions, and developing AI-powered applications to solve practical problems. I'm continuously learning and experimenting with technologies to turn ideas into meaningful digital solutions.";

export const PORTFOLIO_CONTEXT =
  "Studying Information Systems at UIN Syarif Hidayatullah Jakarta, with experience at GDGoC UIN Jakarta.";

export const PORTFOLIO_EXPERIENCE: QuietExperience[] = [
  {
    role: "Tax Operations & Data Management Intern",
    company: "PT Garam Food Indonesia",
    period: "Nov 2026 – Present",
    initials: "GF",
    responsibilities: [
      "Managed and validated structured tax administration data across Microsoft Excel and Coretax DJP.",
      "Maintained VAT (PPN) and Tax Base (DPP) documentation to support accurate tax reporting.",
      "Handled tax invoice data entry, verification, and cancellation workflows.",
      "Processed batch data imports using CSV and XML formats to streamline operational data handling.",
    ],
  },
  {
    role: "Project Manager — Beginner Program (Previously AI/ML Staff)",
    company: "Google Developer Groups on Campus (GDGoC) UIN Jakarta",
    period: "2025–2026",
    initials: "GD",
    responsibilities: [
      "Coordinated the planning and execution of the Beginner Program.",
      "Organized learning sessions and structured the AI/ML learning roadmap.",
      "Managed team collaboration and program activities.",
      "Facilitated beginner-level learning in Artificial Intelligence and Machine Learning.",
    ],
    previousRole: {
      title: "AI/ML Staff",
      points: [
        "Contributed to AI/ML division activities and collaborative learning initiatives.",
        "Supported technical learning activities and knowledge-sharing within the division.",
      ],
    },
  },
];

export const PORTFOLIO_PROJECTS: QuietProject[] = [
  {
    name: "Astra Buddy – Enterprise AI Agent for Legal, Onboarding & Workflow Automation",
    category: "Agentic RAG / MCP · IBM SkillsBuild National Hackathon 2026",
    summary:
      "Agentic RAG and Model Context Protocol (MCP) assistant built to streamline employee onboarding, internal SOP/legal policy queries, and administrative task automation.",
    highlights: [
      "Architecture & Hybrid RAG: Integrates IBM Langflow (MCP Server) with IBM Bob (MCP Client) and Google Gemini LLM, combining DataStax Astra DB vector search for internal policies with DuckDuckGo for real-time web retrieval.",
      "Security & Access Control: Features LLM Guardrails against prompt injection, Role-Based Access Control (HR Mode PIN authentication), and strict privacy boundaries for confidential employee data.",
      "Workspace Automation & HITL: Connects to Google Docs, Gmail, and Google Calendar via Composio Tools to automate document creation, emails, and scheduling with Human-in-the-Loop (Approve/Reject) safeguards.",
    ],
    tags: ["IBM Langflow", "IBM Bob (MCP)", "DataStax Astra DB", "Google Gemini API", "Composio Tools", "Python"],
    hue: 205,
    media: {
      src: "/images/project-1.jpg",
      alt: "Astra Buddy AI agent chat interface showing guardrail responses and HR mode workflow",
    },
  },
  {
    name: "Marginku — AI Margin Defense System for MSMEs (UMKM)",
    category: "AI / Computer Vision · CompFest 18 AI Innovation Challenge",
    summary:
      "Automated profit margin tracking and pricing anomaly detection system for Indonesian MSMEs (UMKM) using Gemini Vision OCR and hybrid catalog matching.",
    highlights: [
      "Custom document processing pipeline utilizing Gemini Vision OCR and a dedicated math engine to extract and validate financial data from physical receipts and shelf scans.",
      "Reconciled scanned items against existing product catalogs using a hybrid matching system combining fuzzy logic and fine-tuned embeddings.",
      "Built with a React/Vite frontend and async Python/FastAPI backend, containerized via Docker and integrated with Supabase.",
    ],
    tags: ["React", "Vite", "Python", "FastAPI", "Docker", "Supabase", "Gemini Vision OCR"],
    hue: 145,
    media: {
      src: "/images/project-2.jpg",
      alt: "Marginku logo",
    },
  },
  {
    name: "CopySense AI — AI-Powered Copywriting & Marketing Analytics Platform",
    category: "Generative AI / Marketing Analytics",
    summary:
      "AI-powered copywriting and marketing analytics platform generating platform-specific promotional content and evaluating quality with NLP and marketing metrics.",
    highlights: [
      "AI-powered marketing copy generation using Google Gemini API with platform-specific adaptation, customizable narrative tones, and a fallback system for reliability.",
      "Viral Score estimation based on CTA, readability, platform suitability, and engagement signals.",
      "Sentiment analysis using VADER sentiment engine and Flesch Reading Ease analysis for content readability evaluation.",
      "Engagement & CTR forecasting, analytics dashboard for generation history and performance patterns, and an interactive algorithm sandbox for real-time sentiment and readability analysis.",
    ],
    tags: ["Google Gemini API", "VADER Sentiment", "NLP", "Analytics Dashboard"],
    hue: 48,
    media: {
      src: "/images/project-3.jpg",
      alt: "CopySense AI landing page, generator dashboard, and analytics dashboard preview",
    },
  },
  {
    name: "Credit Default Prediction Using SVM with RBF Kernel",
    category: "Machine Learning · Journal Submitted",
    summary:
      "Machine learning model predicting credit default risk using Support Vector Machine (SVM) with an RBF kernel, GridSearchCV, and 5-fold cross-validation.",
    highlights: [
      "Conducted data cleaning, exploratory data analysis (EDA), and feature preprocessing with an end-to-end Scikit-learn pipeline.",
      "Implemented SVM with RBF kernel and optimized hyperparameters using GridSearchCV with 5-fold cross-validation.",
      "Evaluated performance using Precision, Recall, F1-Score, Confusion Matrix, and ROC-AUC.",
      "Applied Permutation Feature Importance to identify influential factors in credit default prediction.",
      "Research manuscript submitted to an academic journal (awaiting editorial update).",
    ],
    tags: ["Python", "Scikit-learn", "SVM (RBF)", "GridSearchCV", "Pandas"],
    hue: 265,
    media: {
      src: "/images/project-4.jpg",
      alt: "Credit default prediction journal manuscript and evaluation visualizations",
    },
  },
  {
    name: "Twitter Customer Support Analytics using NLP for AI Chatbot Development",
    category: "Data Analysis / NLP · TOP-60 Hacktiv8 × IBM Capstone",
    summary:
      "Analyzed 240,000+ Twitter customer support interactions to identify recurring issues, brand response times, and AI chatbot automation opportunities.",
    highlights: [
      "Analyzed the distribution of customer and brand interactions across 240,000+ records.",
      "Identified frequently occurring customer topics using text preprocessing and WordCloud analysis.",
      "Extracted most frequently mentioned customer support brands and calculated brand response times to evaluate efficiency.",
      "Generated insights and recommendations for implementing NLP-based AI chatbots (intent classification, sentiment analysis, conversation summarization).",
      "Selected as a TOP-60 capstone project in the Hacktiv8 × IBM Student Developer Initiative program.",
    ],
    tags: ["Python", "Pandas", "NLP", "WordCloud", "Google Colab"],
    hue: 200,
    media: {
      src: "/images/project-5.jpg",
      alt: "Twitter customer support analytics notebook in Google Colab",
    },
  },
];

export const PORTFOLIO_ESSAYS: QuietEssay[] = [];

export const PORTFOLIO_SOCIALS: QuietLink[] = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/raffi_rzq?dmpr=MTBzZ2k5ZzlveDBzaw==",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/raffisyadwirazzaq/",
  },
  // CV link can be added here later
];

export const PORTFOLIO_CERTIFICATIONS: QuietCertificationGroup[] = [
  {
    label: "IBM",
    items: [
      {
        title: "Intelligent by Design: Build an AI Agent",
        issuer: "IBM SkillsBuild",
        image: "/images/certs/ibm-intelligent-by-design.jpg",
      },
      {
        title: "Introduction to Large Language Models",
        issuer: "IBM SkillsBuild",
        image: "/images/certs/ibm-introduction-to-llms.jpg",
      },
      {
        title: "Lab: Troubleshoot Your Code Using IBM Bob",
        issuer: "IBM SkillsBuild",
        image: "/images/certs/ibm-lab-troubleshoot-ibm-bob.jpg",
      },
      {
        title: "Data Classification and Summarization Using IBM Granite",
        issuer: "IBM SkillsBuild",
        date: "07 Aug 2025",
        image: "/images/certs/ibm-data-classification-granite.jpg",
      },
      {
        title: "Classifying Data Using IBM Granite (MDL-563)",
        issuer: "IBM SkillsBuild",
        date: "05 Aug 2025",
        image: "/images/certs/ibm-classifying-data-granite.jpg",
      },
      {
        title: "Summarizing Data Using IBM Granite (MDL-564)",
        issuer: "IBM SkillsBuild",
        date: "05 Aug 2025",
        image: "/images/certs/ibm-summarizing-data-granite.jpg",
      },
    ],
  },
  {
    label: "Dicoding",
    items: [
      {
        title: "Belajar Dasar Cloud dan Gen AI di AWS",
        issuer: "Dicoding Indonesia",
        image: "/images/certs/dicoding-cloud-genai-aws-p1.jpg",
      },
      {
        title: "Spec-Driven Development dengan Kiro",
        issuer: "Dicoding Indonesia",
        image: "/images/certs/dicoding-spec-driven-kiro-p1.jpg",
      },
      {
        title: "Memulai Pemrograman dengan Python",
        issuer: "Dicoding Indonesia",
        image: "/images/certs/dicoding-python-p1.jpg",
      },
      {
        title: "Belajar Machine Learning untuk Pemula",
        issuer: "Dicoding Indonesia",
        image: "/images/certs/dicoding-ml-pemula-p1.jpg",
      },
    ],
  },
  {
    label: "Data & Databases",
    items: [
      {
        title: "Database Design",
        issuer: "Oracle Academy",
        note: "Award of Completion",
        date: "31 Dec 2025",
        image: "/images/certs/oracle-database-design-award.jpg",
      },
      {
        title: "Database Programming with SQL",
        issuer: "Oracle Academy",
        note: "Award of Completion",
        date: "31 Dec 2025",
        image: "/images/certs/oracle-database-programming-sql-award.jpg",
      },
      {
        title: "Creating Data Analyst Online",
        issuer: "Mind Luster",
        date: "07 Nov 2025",
        image: "/images/certs/mindluster-creating-data-analyst.jpg",
      },
      {
        title: "Intro to Data Analytics",
        issuer: "RevoU",
        note: "Mini Course",
        date: "15 Aug 2025",
        image: "/images/certs/revou-intro-to-data-analytics.jpg",
      },
    ],
  },
];
