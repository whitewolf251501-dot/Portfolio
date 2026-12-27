// Secure public Q&A endpoint using modular independent adapters & redacted telemetry
// - Allow-listed agent IDs
// - Origin allow-list (MY_WORLD_ALLOWED_ORIGINS, same-origin by default)
// - Input validation (1-240 chars) & safe security headers
// - Per-IP rate limit (20 req/min) + daily request cap (MY_WORLD_DAILY_CAP, default 2000)
// - Zero owner DB, memory, client record, or secret exposure
// - Honest mode: "grounded-demo" (no fake live LLM claims)

import {
  ALLOWED_AGENT_IDS,
  PUBLIC_AGENT_PROFILES,
  recordRedactedTelemetry,
  runGroundedPublicAdapter,
  type PublicAgentId,
} from '../../../_lib/adapters.ts';

const RATE_BUCKET = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 60_000;
const MAX_REQ_PER_WINDOW = 20;
const DAILY_CAP = Number(process.env.MY_WORLD_DAILY_CAP || '2000');
let dailyState = { day: new Date().toISOString().slice(0, 10), count: 0 };

const ALLOWED_ORIGINS = new Set(
  (process.env.MY_WORLD_ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
);

function checkRateLimit(key: string): boolean {
  const now = Date.now();
  const entry = RATE_BUCKET.get(key);
  if (!entry || entry.resetAt < now) {
    RATE_BUCKET.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (entry.count >= MAX_REQ_PER_WINDOW) return false;
  entry.count += 1;
  return true;
}

function checkDailyCap(): boolean {
  const today = new Date().toISOString().slice(0, 10);
  if (dailyState.day !== today) {
    dailyState = { day: today, count: 0 };
  }
  if (dailyState.count >= DAILY_CAP) return false;
  dailyState.count += 1;
  return true;
}

export default function handler(
  req: {
    method?: string;
    query?: { agentId?: string };
    body?: { question?: unknown };
    headers?: Record<string, string | string[] | undefined>;
  },
  res: {
    setHeader?: (k: string, v: string) => void;
    status: (c: number) => { json: (b: unknown) => void };
  }
) {
  const startMs = Date.now();
  const originRaw = req.headers?.['origin'];
  const origin = Array.isArray(originRaw) ? originRaw[0] : originRaw;
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    res.setHeader?.('Access-Control-Allow-Origin', origin);
    res.setHeader?.('Vary', 'Origin');
  }
  res.setHeader?.('X-Content-Type-Options', 'nosniff');
  res.setHeader?.('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') {
    res.setHeader?.('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader?.('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(204).json({});
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const agentId = String(req.query?.agentId || '').toLowerCase();
  if (!ALLOWED_AGENT_IDS.has(agentId)) {
    return res.status(404).json({ error: 'Unknown public agent' });
  }

  const ipHeader = req.headers?.['x-forwarded-for'];
  const clientIp = Array.isArray(ipHeader) ? ipHeader[0] : (ipHeader || 'anonymous').split(',')[0].trim();
  if (!checkRateLimit(clientIp)) {
    recordRedactedTelemetry({ agentId, mode: 'grounded-demo', statusCode: 429, latencyMs: Date.now() - startMs });
    return res.status(429).json({ error: 'Rate limit exceeded. Please wait a moment.' });
  }

  if (!checkDailyCap()) {
    recordRedactedTelemetry({ agentId, mode: 'grounded-demo', statusCode: 429, latencyMs: Date.now() - startMs });
    return res.status(429).json({ error: 'Daily public demo budget reached. Please try again tomorrow.' });
  }

  const rawQuestion = typeof req.body?.question === 'string' ? req.body.question.trim() : '';
  if (!rawQuestion || rawQuestion.length > 240) {
    return res.status(400).json({ error: 'Question must be 1–240 characters.' });
  }

  const typedId = agentId as PublicAgentId;
  const profile = PUBLIC_AGENT_PROFILES[typedId];
  const reply = runGroundedPublicAdapter(typedId, rawQuestion);

  recordRedactedTelemetry({ agentId, mode: 'grounded-demo', statusCode: 200, latencyMs: Date.now() - startMs });

  return res.status(200).json({
    ok: true,
    agentId,
    status: profile.status,
    mode: 'grounded-demo',
    reply,
  });
}
