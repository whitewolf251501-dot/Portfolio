// Independent public agent adapters & redacted aggregate telemetry (zero owner DB/memory/tool access)

export type PublicAgentId = 'victor' | 'yuvi' | 'thalos' | 'orion';

export interface PublicAgentProfile {
  id: PublicAgentId;
  displayName: string;
  environmentName: string;
  status: 'Demo' | 'Preview';
  summary: string;
  limits: string;
}

export const PUBLIC_AGENT_PROFILES: Record<PublicAgentId, PublicAgentProfile> = {
  victor: {
    id: 'victor',
    displayName: 'Victor',
    environmentName: 'Command Sanctuary',
    status: 'Demo',
    summary:
      "Shlok's personal AI agent and welcome guide. Can explain the world and other systems only within explicit public boundaries.",
    limits: 'No access to owner memories, devices, files, emails, or unrestricted cross-agent control.',
  },
  yuvi: {
    id: 'yuvi',
    displayName: 'Yuvi',
    environmentName: 'Companion Realm',
    status: 'Demo',
    summary: 'Personal AI assistant and business OS project with auth-gated Groq proxy and RLS-backed Supabase schema.',
    limits: 'No access to tenant data, billing, CRM leads, or API keys.',
  },
  thalos: {
    id: 'thalos',
    displayName: 'Thalos',
    environmentName: 'Intelligence Citadel',
    status: 'Demo',
    summary: 'Agentic business intelligence and operations OS with a 9-agent orchestrator, hybrid pgvector RAG, and durable worker.',
    limits: 'No access to live leads, outreach history, invoices, or internal prompts.',
  },
  orion: {
    id: 'orion',
    displayName: 'Orion',
    environmentName: 'Financial Observatory',
    status: 'Preview',
    summary:
      'Financial management platform architecture for Tradosphere Wealth Management. Currently pre-production (live backend unreachable: HTTP 530).',
    limits: 'Synthetic demo only — zero real client, employee, financial, or KYC data.',
  },
};

export const ALLOWED_AGENT_IDS = new Set<string>(Object.keys(PUBLIC_AGENT_PROFILES));

export function runGroundedPublicAdapter(agentId: PublicAgentId, question: string): string {
  const profile = PUBLIC_AGENT_PROFILES[agentId];
  const q = question.toLowerCase();

  if (q.includes('different') || q.includes('compare')) {
    return `[${profile.status}] ${profile.displayName} represents the ${profile.environmentName}. Victor is the central guide; Yuvi focuses on assistant/business-OS workflows; Thalos focuses on multi-agent business intelligence and operations; Orion focuses on Tradosphere's financial management architecture.`;
  }
  if (q.includes('limit') || q.includes('safe') || q.includes('private') || q.includes('try')) {
    return `[${profile.status}] Safe public scope for ${profile.displayName}: role, architecture, and status Q&A only. ${profile.limits}`;
  }
  if (q.includes('personality') || q.includes('style') || q.includes('who are you')) {
    return `[${profile.status}] ${profile.displayName}'s final personality and tone will be supplied by Shlok later. Current verified summary: ${profile.summary}`;
  }
  return `[${profile.status} — Grounded Public Profile] ${profile.summary} Boundaries: ${profile.limits}`;
}

export interface RedactedTelemetryEvent {
  timestamp: string;
  agentId: string;
  mode: 'grounded-demo';
  statusCode: number;
  latencyMs: number;
}

const telemetryRing: RedactedTelemetryEvent[] = [];

export function recordRedactedTelemetry(event: Omit<RedactedTelemetryEvent, 'timestamp'>): void {
  if (telemetryRing.length >= 200) telemetryRing.shift();
  telemetryRing.push({ timestamp: new Date().toISOString(), ...event });
}
