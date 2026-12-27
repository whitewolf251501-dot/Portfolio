export type AgentId = 'victor' | 'yuvi' | 'thalos' | 'orion';
export type ServiceStatus = 'Live' | 'Demo' | 'Preview' | 'Planned' | 'Offline';

export interface FutureTeamMemberSlot {
  slotId: string;
  label: string;
  role: string;
  genderPresentation: 'TBD';
  status: 'Future team member';
}

export interface AgentCharacterDef {
  id: AgentId;
  displayName: string;
  systemId: string;
  environmentName: string;
  accentColor: string;
  position: [number, number, number];
  roleSummary: string;
  personalityProfileRef: string;
  modelAssetRef: string | null;
  animationSetRef: string | null;
  publicCapabilities: string[];
  publicLimitations: string[];
  relatedProjectId: string;
  serviceStatus: ServiceStatus;
  suggestedQuestions: string[];
  teamRoster: FutureTeamMemberSlot[];
}

const makeFutureSlots = (prefix: string, count = 5): FutureTeamMemberSlot[] =>
  Array.from({ length: count }, (_, i) => ({
    slotId: `${prefix}-slot-${i + 1}`,
    label: `Future Team Member ${i + 1}`,
    role: 'Pending Shlok specification',
    genderPresentation: 'TBD',
    status: 'Future team member',
  }));

export const PRIMARY_AGENTS: AgentCharacterDef[] = [
  {
    id: 'victor',
    displayName: 'Victor',
    systemId: 'victor-noctis',
    environmentName: 'Command Sanctuary',
    accentColor: '#f5b963',
    position: [-6.5, 0, -5.8],
    roleSummary:
      "Shlok's personal AI agent and primary welcome guide in MY WORLD. Can coordinate other systems only through explicit backend allow-lists. (Provisional — final personality pending owner input.)",
    personalityProfileRef: 'pending://shlok/victor-personality',
    modelAssetRef: null, // AST-CHAR-01 held for license & compression check
    animationSetRef: 'procedural-avatar-v1',
    publicCapabilities: [
      'Welcome visitors and explain MY WORLD destinations',
      'Describe the four-system AI ecosystem at a public level',
      'Point visitors to relevant projects, CV, and Contact Gateway',
    ],
    publicLimitations: [
      'No public access to owner memories, devices, files, or emails',
      'No unrestricted control over Yuvi, Thalos, or Orion',
      'Public Q&A runs in grounded Demo/Preview mode until live gateway is authorized',
    ],
    relatedProjectId: 'victor',
    serviceStatus: 'Demo',
    suggestedQuestions: [
      'What do you do?',
      'How do you work with the other agents?',
      'What can I explore in MY WORLD?',
      'What are your limits here?',
    ],
    teamRoster: makeFutureSlots('victor', 5),
  },
  {
    id: 'yuvi',
    displayName: 'Yuvi',
    systemId: 'yuvi-os',
    environmentName: 'Companion Realm',
    accentColor: '#5ce1e6',
    position: [6.5, 0, -5.8],
    roleSummary:
      'Personal AI assistant and business OS project featuring research proxies, Groq integration, and RLS-backed data architecture. (Provisional — final public positioning pending Decision D-014.)',
    personalityProfileRef: 'pending://shlok/yuvi-personality',
    modelAssetRef: null,
    animationSetRef: 'procedural-avatar-v1',
    publicCapabilities: [
      'Explain Yuvi’s public architecture and capabilities',
      'Compare Yuvi with Victor, Thalos, and Orion',
      'Share verified project status (auth-gated live Vercel deployment)',
    ],
    publicLimitations: [
      'No public access to tenant data, CRM leads, or billing',
      'No live tool execution or API keys exposed to visitors',
      'Final personality and tone will be supplied by Shlok',
    ],
    relatedProjectId: 'yuvi',
    serviceStatus: 'Demo',
    suggestedQuestions: [
      'What is Yuvi?',
      'How are you different from Victor?',
      'What kind of work do you help with?',
      'What can I safely try here?',
    ],
    teamRoster: makeFutureSlots('yuvi', 5),
  },
  {
    id: 'thalos',
    displayName: 'Thalos',
    systemId: 'thalos-bos',
    environmentName: 'Intelligence Citadel',
    accentColor: '#8aa4ff',
    position: [-6.5, 0, 5.2],
    roleSummary:
      'Agentic business intelligence and operations OS with a 9-agent orchestrator, hybrid pgvector RAG, approval gates, and a durable Railway worker. (Provisional summary.)',
    personalityProfileRef: 'pending://shlok/thalos-personality',
    modelAssetRef: null,
    animationSetRef: 'procedural-avatar-v1',
    publicCapabilities: [
      'Explain how Thalos structures research, workflows, and approval gates',
      'Outline the 9-agent concept without exposing internal prompts',
      'Share verified live API health status (owner PIN-gated)',
    ],
    publicLimitations: [
      'No access to live leads, invoices, outreach history, or client records',
      'No outbound messages or workflows run from this public portfolio',
      'Demonstrations use approved public descriptions only',
    ],
    relatedProjectId: 'thalos',
    serviceStatus: 'Demo',
    suggestedQuestions: [
      'What business problems is Thalos designed to support?',
      'How does your approval-gate workflow work?',
      'How are you different from Yuvi or Victor?',
      'What is live versus preview?',
    ],
    teamRoster: makeFutureSlots('thalos', 5),
  },
  {
    id: 'orion',
    displayName: 'Orion',
    systemId: 'orion-twm',
    environmentName: 'Financial Observatory',
    accentColor: '#7dd3a8',
    position: [6.5, 0, 5.2],
    roleSummary:
      'AI-powered financial management platform concept developed for Tradosphere Wealth Management. Uses PostgreSQL 16 FORCE RLS and pgvector RAG. (Live backend currently offline: HTTP 530.)',
    personalityProfileRef: 'pending://shlok/orion-personality',
    modelAssetRef: null,
    animationSetRef: 'procedural-avatar-v1',
    publicCapabilities: [
      'Explain Orion’s high-level architectural concept',
      'Demonstrate privacy-first synthetic data principles',
      'Clarify current status honestly (pre-production / backend unreachable)',
    ],
    publicLimitations: [
      'Synthetic demo data ONLY — zero real client, financial, or KYC data',
      'Live backend is currently unreachable (HTTP 530 on /api/v1/health)',
      'Brand assets and screenshots require Tradosphere permission',
    ],
    relatedProjectId: 'orion',
    serviceStatus: 'Preview',
    suggestedQuestions: [
      'What is Orion?',
      'Why is Orion shown as Preview instead of Live?',
      'How does Orion handle privacy and data safety?',
      'What is Orion’s role in the wider portfolio?',
    ],
    teamRoster: makeFutureSlots('orion', 5),
  },
];

export const AGENT_MAP: Record<AgentId, AgentCharacterDef> = PRIMARY_AGENTS.reduce(
  (acc, a) => {
    acc[a.id] = a;
    return acc;
  },
  {} as Record<AgentId, AgentCharacterDef>
);

export function buildGroundedDemoReply(agent: AgentCharacterDef, question: string): string {
  const q = question.toLowerCase();
  if (q.includes('different') || q.includes('compare') || q.includes('other')) {
    return `${agent.displayName} represents the ${agent.environmentName} (${agent.systemId}). While Victor acts as the central welcome guide, Yuvi focuses on assistant/business-OS workflows, Thalos focuses on multi-agent business intelligence and durable operations, and Orion focuses on Tradosphere's financial management architecture.`;
  }
  if (q.includes('limit') || q.includes('safe') || q.includes('try') || q.includes('private')) {
    return `Public visitors can safely ask about ${agent.displayName}'s role, architecture, and status. Boundaries here: ${agent.publicLimitations.join(' · ')}.`;
  }
  if (q.includes('live') || q.includes('status') || q.includes('work')) {
    return `Current MY WORLD status for ${agent.displayName}: ${agent.serviceStatus}. ${agent.roleSummary}`;
  }
  if (q.includes('personality') || q.includes('who are you') || q.includes('style')) {
    return `${agent.displayName}'s final personality and tone will be supplied by Shlok later. For now, here is the verified role summary: ${agent.roleSummary}`;
  }
  return `[${agent.serviceStatus} — Approved Public Profile] ${agent.roleSummary} Public capabilities: ${agent.publicCapabilities.join('; ')}.`;
}
