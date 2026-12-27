# P2 — Real AI Ecosystem Audit & Secure Integration Plan

**Date:** 2026-12-27  
**Status:** Architecture & Plan ONLY — **NO live AI services activated, NO production systems connected, NO spend incurred.**

---

## 1. Audited Live Ecosystem Reality (Verified 2026-12-27)

| System | Repo & Stack | Live Status (2026-12-27) | Auth / Boundary | RAG / DB | Real Capability vs. MY WORLD |
|---|---|---|---|---|---|
| **Victor** | `D:\Victor` (`7254104`) — Next.js 15, R3F, Kotlin Android, Rust Win32 | `victor-noctis.vercel.app` **200**; `/api/victor/system` **401** | Owner scrypt + trusted device + VTE L0–L4 | Supabase + `pgvector` | **Owner-only Live.** NOT connected to MY WORLD (`Demo` label). |
| **Yuvi** | `D:\yuvi - update\yuvi` (`1a66beb`) — React 19, Vite 7, Vercel Serverless | `yuvi-nine.vercel.app` **200**; `/api/groq` **401** | Auth-gated API + RLS | Supabase (24 tables) | **Owner-only Live.** NOT connected to MY WORLD (`Demo` label). |
| **Thalos** | `D:\thalos-backend-v2` (`fc11937`) — Next.js 16 export, Express 4, Railway worker | `thalos-eosin.vercel.app` **200**; Railway `/health/ready` **200** | PIN/JWT + approval queue | Supabase PG 17 + `pgvector` | **Owner-only Live.** NOT connected to MY WORLD (`Demo` label). |
| **Orion** | `Orion` (`96e0a7c`) — Next.js 16, plain `pg`, Docker Compose | `twm-orion.vercel.app` **200 UI**; `/api/v1/health` **`530`** | `FORCE RLS` + MFA + Pseudonymiser | PG 16 + `pgvector` (59 migrations) | **Offline / Pre-prod (`530`).** Synthetic `Preview` only. |

**MY WORLD today (`api/`):** Grounded keyword-matched JSON handlers (`mode: "grounded-demo"`). Zero external LLM calls, zero owner DB queries, zero secrets.

---

## 2. Proposed Secure MY WORLD Core Architecture (Future Optional Upgrade)

```text
Browser (3D / Compact UI)
  → POST /api/public/agents/:agentId/chat
    → Origin / CORS Allow-List
    → Distributed Rate Limiter (e.g., Upstash Redis / Vercel KV — IP + session)
    → Input Validator (<= 240 chars, allow-listed agentId ∈ {victor,yuvi,thalos,orion})
    → Prompt-Injection / Topic Policy Filter (untrusted visitor text isolated from system prompt)
    → Daily Token / Cost Hard Cap (fail-closed → fallback to grounded-demo JSON)
    → Independent Public Adapter (grounded ONLY on approved public JSON profile — ZERO owner DB/memory/tools!)
      ├── victorAdapter (optionally routes public Qs via explicit allow-list)
      ├── yuviAdapter
      ├── thalosAdapter
      └── orionAdapter (synthetic demo context ONLY)
    → Redacted Aggregate Telemetry (latency, status code, agentId — NO raw chat logs by default)
```

### Key Non-Negotiable Security Rules
1. **Never query owner production databases** (Victor, Yuvi, Thalos, Orion Supabase/PG) from public MY WORLD endpoints.
2. **Never pass private memory, internal prompts, API keys, client leads, or KYC/financial data** into any public adapter.
3. **Fail-closed fallback:** Any LLM timeout, 429, or budget cap hit cleanly returns the grounded `Demo`/`Preview` profile response with an accurate status badge.
4. **Honest labels only:**
   - `Live`: real server-side LLM or audited public endpoint verified end-to-end.
   - `Demo`: grounded profile / scripted public Q&A.
   - `Preview`: visual/conceptual only (used for Orion while `530` & awaiting permission).
   - `Planned`: not yet built.
   - `Offline`: temporarily unreachable.

---

## 3. Scripted / Grounded Demo vs. Limited Live Public AI

| Criterion | Grounded Demo (Current MVP) | Limited Live Public LLM (Optional Future) |
|---|---|---|
| **Cost** | **$0 / month** | Variable API usage (must cap daily budget hard) |
| **Reliability** | **100%** (zero external downtime) | Depends on provider uptime & latency |
| **Privacy / Leakage Risk** | **Near zero** (static approved text) | Low *only* with strict isolation, no tools, no owner DB |
| **Conversational Feel** | Structured, predictable, limited phrasing | Natural phrasing within approved public knowledge |
| **Setup Requirements** | Ready today | Provider key (server-side only), KV rate limit, CORS allow-list, cost alert, prompt-injection tests |

**Recommendation:** Launch MVP with **Grounded Demo (`$0`, zero risk)** and optionally enable a **single server-side read-only LLM adapter** (e.g., Gemini Flash-Lite or Groq with strict `$1–$5/mo` hard cap + Upstash rate limit) **only after** Shlok approves budget, provider key, and final agent personalities.

---

## 4. Monitoring & Abuse Controls (When Live Is Approved)
- Per-IP (`10–20 req/min`) and per-session (`50 req/day`) rate limits in distributed store (replace current in-memory `Map`).
- Hard daily token budget cap triggering automatic fallback to `grounded-demo`.
- Request timeout (`8s` max), `240`-char input cap, `400`-char output cap.
- Zero raw chat-content persistence by default; log only `{ timestamp, agentId, mode, statusCode, latencyMs }`.
- Alert trigger at 75% and 100% of monthly spend cap.
