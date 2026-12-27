// Independent universe & team rosters sourced directly from verified repositories.
// Zero merging across universes; zero invented final personalities.
// RULE: VICTOR IS THE ONLY WOLF. Yuvi, Thalos, and Orion are HUMAN Shlok variants.

export interface TeamMemberRecord {
  id: string;
  currentName: string;
  proposedName?: string;
  role: string;
  description: string;
  status: 'established' | 'proposed_rename_pending_approval';
}

export interface UniverseDefinition {
  id: 'victor' | 'yuvi' | 'thalos' | 'orion';
  displayName: string;
  universeName: string;
  characterKind: 'wolf' | 'human-variant';
  assetStatus: 'victor-glb-loaded' | 'awaiting-approved-human-reference';
  summary: string;
  teamSource: string;
  team: TeamMemberRecord[];
}

export const UNIVERSES: Record<UniverseDefinition['id'], UniverseDefinition> = {
  victor: {
    id: 'victor',
    displayName: 'Victor',
    universeName: 'Velmora Intelligence',
    characterKind: 'wolf', // THE ONLY WOLF
    assetStatus: 'victor-glb-loaded',
    summary:
      "Shlok's personal AI assistant and Intelligence Commander. Coordinates workflows across projects and ecosystems within explicit permission boundaries.",
    teamSource: 'D:\\Victor (VTE L0–L4 capability registry; owner-only live)',
    team: [
      { id: 'vte-core', currentName: 'VTE Core', role: 'Authority & Approvals', description: 'Enforces L0–L4 trust boundaries and single-use approvals.', status: 'established' },
      { id: 'model-router', currentName: 'Model Router', role: 'Intelligence Routing', description: 'Routes requests across configured providers with failover.', status: 'established' },
      { id: 'memory-rag', currentName: 'Memory & RAG', role: 'Semantic Knowledge', description: 'Hybrid keyword + vector retrieval (owner-only).', status: 'established' },
    ],
  },
  yuvi: {
    id: 'yuvi',
    displayName: 'Yuvi',
    universeName: 'Companion Realm',
    characterKind: 'human-variant', // Human Shlok variant — awaiting approved likeness GLB
    assetStatus: 'awaiting-approved-human-reference',
    summary:
      'Human Shlok variant representing the live Yuvi ecosystem (https://yuvi-nine.vercel.app/#AI-Team). Preserves established 7-employee roster.',
    teamSource: 'D:\\yuvi - update\\yuvi/.../lib/execution/taskSystem.ts',
    team: [
      { id: 'yuvi-scout', currentName: 'Scout', role: 'Lead Intelligence', description: 'Finds, normalizes, researches, enriches, qualifies and scores potential leads.', status: 'established' },
      { id: 'yuvi-hunter', currentName: 'Hunter', role: 'Outreach & Follow-up', description: 'Handles personalized outreach drafts, follow-ups and reply classification.', status: 'established' },
      { id: 'yuvi-spark', currentName: 'Spark', role: 'Content Intelligence', description: 'Creates content strategy and content assets (carousels, posts, scripts).', status: 'established' },
      { id: 'yuvi-publisher', currentName: 'Publisher', role: 'Distribution', description: 'Handles content scheduling, publishing and platform formatting.', status: 'established' },
      { id: 'yuvi-analyst', currentName: 'Analyst', role: 'Performance Intelligence', description: 'Analyzes business, content and campaign performance.', status: 'established' },
      { id: 'yuvi-operator', currentName: 'Operator', role: 'Business Operations', description: 'Handles CRM operations, state persistence, approval tokens and workflow execution.', status: 'established' },
      { id: 'yuvi-researcher', currentName: 'Researcher', role: 'Deep Research', description: 'Performs deep company, competitor and digital footprint research.', status: 'established' },
    ],
  },
  thalos: {
    id: 'thalos',
    displayName: 'Thalos',
    universeName: 'Intelligence Citadel',
    characterKind: 'human-variant', // Human Shlok variant — awaiting approved likeness GLB
    assetStatus: 'awaiting-approved-human-reference',
    summary:
      'Human Shlok variant leading the 9-agent Thalos business intelligence & operations team. Proposed specialist names await owner approval before replacing functional titles.',
    teamSource: 'D:\\thalos-backend-v2/src/intelligence/agentService.ts',
    team: [
      { id: 'th-scout', currentName: 'Scout', proposedName: 'Kael', role: 'Discovery Specialist', description: 'Identifies public opportunities and prospect signals.', status: 'proposed_rename_pending_approval' },
      { id: 'th-hunter', currentName: 'Hunter', proposedName: 'Rohan', role: 'Outreach Specialist', description: 'Drafts personalized outreach & follow-up queues (approval-gated).', status: 'proposed_rename_pending_approval' },
      { id: 'th-researcher', currentName: 'Researcher', proposedName: 'Mira', role: 'Deep Research Specialist', description: 'Verifies website audits, evidence claims & RAG knowledge.', status: 'proposed_rename_pending_approval' },
      { id: 'th-analyst', currentName: 'Analyst', proposedName: 'Dev', role: 'Analytics Specialist', description: 'Synthesizes business metrics, KPIs & pipeline insights.', status: 'proposed_rename_pending_approval' },
      { id: 'th-operator', currentName: 'Operator', proposedName: 'Nora', role: 'Operations Specialist', description: 'Coordinates clients, projects, tasks & milestones.', status: 'proposed_rename_pending_approval' },
      { id: 'th-spark', currentName: 'Spark', proposedName: 'Zara', role: 'Content Strategy Specialist', description: 'Produces ideation briefs, captions and creative scripts.', status: 'proposed_rename_pending_approval' },
      { id: 'th-publisher', currentName: 'Publisher', proposedName: 'Kabir', role: 'Distribution Specialist', description: 'Manages approved content & email dispatch (approval-gated).', status: 'proposed_rename_pending_approval' },
      { id: 'th-closer', currentName: 'Closer', proposedName: 'Vikram', role: 'Proposals & Commercial Specialist', description: 'Prepares qualification, proposals & GST invoices (approval-gated).', status: 'proposed_rename_pending_approval' },
    ],
  },
  orion: {
    id: 'orion',
    displayName: 'Orion',
    universeName: 'Financial Observatory',
    characterKind: 'human-variant', // Human Shlok variant — awaiting approved likeness GLB
    assetStatus: 'awaiting-approved-human-reference',
    summary:
      'Human Shlok variant representing the independent Orion / Tradosphere platform. Preserves established 5-agent roster (kept strictly separate from Thalos & Yuvi; synthetic demo only).',
    teamSource: 'Orion/twm-v2/src/test/db.ts',
    team: [
      { id: 'or-muse', currentName: 'Muse', role: 'Educational & Marketing Drafts', description: 'Drafts compliant educational content for human review; never gives investment advice.', status: 'established' },
      { id: 'or-echo', currentName: 'Echo', role: 'Communication Support', description: 'Drafts short communication text for human review; no messaging channels connected.', status: 'established' },
      { id: 'or-scout', currentName: 'Scout', role: 'Lead Intelligence Suggestions', description: 'Summarizes visible lead info & suggests next actions; never mutates records.', status: 'established' },
      { id: 'or-atlas', currentName: 'Atlas', role: 'Analytics & Signal Commentary', description: 'Explains aggregated metrics & independent signal analysis; never approves/publishes.', status: 'established' },
      { id: 'or-forge', currentName: 'Forge', role: 'Admin & Ops Suggestions', description: 'Suggests operational improvements requiring Admin approval.', status: 'established' },
    ],
  },
};
