export type ProjectStatus = 'Live (Owner-gated)' | 'Live (Client PWA)' | 'Prototype' | 'Pre-production' | 'Offline (530)' | 'Planned';

export interface ProjectItem {
  id: string;
  name: string;
  category: 'ai-system' | 'web-app' | 'tool' | 'archive';
  status: ProjectStatus;
  summary: string;
  stack: string[];
  liveUrl?: string;
  permissionNote?: string;
  verifiedDate: string;
}

export const PORTFOLIO_CONTENT = {
  owner: {
    displayName: 'Shlok Pandya',
    title: 'Technologist · AI Systems Builder · Creative',
    headline: 'A personal digital world built to explore real systems, work, and creative craft.',
    focusAreas: [
      'AI Systems & Agentic Workflows',
      'Full-Stack Web & Mobile Applications',
      'Business Operations & Digital Solutions',
      'Creative Disciplines: Dance, Fashion, Drama & Music',
    ],
  },
  contact: {
    email: null as string | null, // Pending Shlok's public email
    linkedin: null as string | null, // Pending Shlok's LinkedIn URL
    githubPersonal: 'https://github.com/whitewolf251501-dot',
    githubOrg: 'https://github.com/yugantargrowth-cmyk',
    cvUrl: null as string | null, // Pending Shlok's verified PDF CV
  },
  education: {
    note: 'Full education profile will be published here shortly.',
  },
  experience: {
    note: 'Full experience timeline and milestone records will be published here shortly.',
  },
  skills: {
    technical: ['TypeScript', 'React', 'Next.js', 'Vite', 'Three.js / R3F', 'Node.js / Express', 'Python', 'PostgreSQL & pgvector', 'Supabase', 'Vercel & Railway', 'Android (Kotlin / Compose)'],
    aiSystems: ['Agent Orchestration', 'Hybrid RAG (pgvector + FTS)', 'Tool Approval Gates', 'Multi-Provider LLM Routing', 'Prompt-Injection & SSRF Guards'],
    business: ['Operations', 'Sales & Outreach Systems', 'Client Relations', 'Recruitment', 'SEO & Content', 'Marketing', 'Lead Generation'],
    creative: ['Dance', 'Fashion', 'Drama', 'Music'],
  },
  projects: [
    {
      id: 'victor',
      name: 'Victor (Victor Noctis)',
      category: 'ai-system',
      status: 'Live (Owner-gated)',
      summary: 'Personal multi-surface AI companion across Web, Android, and a native Rust/Win32 3D wolf desktop companion with policy-gated tool execution (VTE L0–L4).',
      stack: ['Next.js 15', 'Three.js', 'Kotlin/Compose', 'Rust/Win32', 'Supabase pgvector'],
      liveUrl: 'https://victor-noctis.vercel.app',
      verifiedDate: '2026-12-27',
    },
    {
      id: 'thalos',
      name: 'Thalos',
      category: 'ai-system',
      status: 'Live (Owner-gated)',
      summary: 'Decoupled AI Business Operating System with CRM, outreach recovery, GST PDFs, hybrid pgvector+FTS RAG, 9-agent orchestrator, and durable worker.',
      stack: ['Next.js 16', 'Express 4', 'Railway Worker', 'Supabase PG 17', 'pgvector'],
      liveUrl: 'https://thalos-eosin.vercel.app',
      verifiedDate: '2026-12-27',
    },
    {
      id: 'yuvi',
      name: 'Yuvi',
      category: 'ai-system',
      status: 'Live (Owner-gated)',
      summary: 'AI Business OS & assistant platform with auth-gated Groq proxy, PageSpeed/Places research pipelines, and 24-table Supabase RLS schema.',
      stack: ['React 19', 'Vite 7', 'Vercel Serverless', 'Supabase RLS', 'Groq'],
      liveUrl: 'https://yuvi-nine.vercel.app',
      verifiedDate: '2026-12-27',
    },
    {
      id: 'orion',
      name: 'Orion (Tradosphere)',
      category: 'ai-system',
      status: 'Offline (530)',
      summary: 'AI-powered financial management platform architecture associated with Tradosphere Wealth Management. Synthetic demo only; live backend currently unreachable (530).',
      stack: ['Next.js 16', 'PostgreSQL 16 + pgvector', '59 FORCE RLS migrations', 'Docker Compose'],
      permissionNote: 'Tradosphere permission required before public screenshots or real branding.',
      verifiedDate: '2026-12-27',
    },
    {
      id: 'twm-app',
      name: 'TWM-App',
      category: 'web-app',
      status: 'Live (Client PWA)',
      summary: 'Financial services and operations PWA built for Tradosphere with RBAC, AES-256-GCM credential vault, and non-advisory AI guardrails.',
      stack: ['Next.js 14', 'Prisma 5', 'Supabase', 'TypeScript'],
      permissionNote: 'Tradosphere permission required before public screenshots.',
      verifiedDate: '2026-12-27',
    },
    {
      id: 'jfs-os',
      name: 'JFS-OS & JFS-web',
      category: 'web-app',
      status: 'Live (Client PWA)',
      summary: 'Lead management PWA, June AI CRM assistant, and customer website for Jangid Furniture Studio. API is auth-gated.',
      stack: ['React 18', 'Vite 5', 'Vercel Serverless', 'Supabase', 'Groq'],
      permissionNote: 'Client permission required before naming details or screenshots.',
      verifiedDate: '2026-12-27',
    },
    {
      id: 'saathscene',
      name: 'SaathScene',
      category: 'web-app',
      status: 'Live (Client PWA)',
      summary: 'Social companionship platform web application built with Vite 6 and Vercel Serverless API intake.',
      stack: ['Vite 6', 'Vanilla JS', 'Vercel Serverless'],
      verifiedDate: '2026-12-22',
    },
    {
      id: 'lead-gen-cli',
      name: 'Yugantar Lead Generator',
      category: 'tool',
      status: 'Prototype',
      summary: 'Deterministic free-source lead discovery, enrichment, and scoring CLI with SSRF/CSV-injection safeguards.',
      stack: ['Python 3.11+', 'SQLite', 'pytest'],
      verifiedDate: '2026-12-22',
    },
    {
      id: 'yuvi-extension',
      name: 'Yuvii Browser Extension',
      category: 'tool',
      status: 'Prototype',
      summary: 'Chrome Manifest V3 AI sidepanel featuring React, TypeScript, and Three.js.',
      stack: ['Chrome MV3', 'React 18', 'Three.js', 'Vite'],
      verifiedDate: '2026-12-22',
    },
    {
      id: 'ai-valhalla',
      name: 'AI Valhalla',
      category: 'archive',
      status: 'Prototype',
      summary: 'Terminal-only Python job discovery and scoring pipeline with Obsidian Vault integration.',
      stack: ['Python', 'Typer / Rich', 'Obsidian Vault'],
      verifiedDate: '2026-12-22',
    },
  ] as ProjectItem[],
  creativeDisciplines: [
    { id: 'dance', title: 'Dance', description: 'Movement, choreography, and stage presence. Media pending owner upload.' },
    { id: 'fashion', title: 'Fashion', description: 'Personal styling, silhouettes, and editorial expression. Media pending owner upload.' },
    { id: 'drama', title: 'Drama', description: 'Performance, storytelling, and character work. Media pending owner upload.' },
    { id: 'music', title: 'Music', description: 'Sound, rhythm, and musical exploration. Media pending owner upload.' },
  ],
  businessCapabilities: [
    { id: 'ops', title: 'Operations', description: 'Building structured, fail-closed workflows and durable task systems (demonstrated in Thalos & Yuvi).' },
    { id: 'sales', title: 'Sales & Lead Generation', description: 'Deterministic lead discovery, enrichment, and outreach cadence design.' },
    { id: 'client', title: 'Client Relations', description: 'Practical delivery trackers, transparent proposals, and approval-gated communication.' },
    { id: 'recruitment', title: 'Recruitment', description: 'Process structure and evaluation tooling. Case summaries pending owner input.' },
    { id: 'seo', title: 'SEO & Marketing', description: 'Search clarity, social presence, and content workflows. Metrics pending verified evidence.' },
  ],
};
