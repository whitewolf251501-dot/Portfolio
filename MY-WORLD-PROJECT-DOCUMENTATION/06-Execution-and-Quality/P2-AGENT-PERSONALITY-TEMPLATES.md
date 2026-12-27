# P2 — AI Agent Personality & Role Templates

**Date:** 2026-12-27  
**Status:** Empty owner-input templates — **Do NOT invent or finalize personalities.**  
**Rule:** Each primary agent has 5 extensible future team slots kept **empty** until Shlok supplies approved roles, character designs, and identities.

---

## Shared Schema (All 4 Primary Agents)

```yaml
id: <victor|yuvi|thalos|orion>
displayName: <Name>
environmentName: <Chamber>
serviceStatus: <Live|Demo|Preview|Planned|Offline>
roleSummary: "[SHLOK TO SUPPLY]"
responsibilities: []
personality:
  traits: []
  tone: "[SHLOK TO SUPPLY]"
  communicationStyle: "[SHLOK TO SUPPLY]"
  signaturePhrases: []
publicCapabilities: []
publicLimitations: []
approvedKnowledgeRefs: []
suggestedQuestions: []
systemInstructionsPublicSafe: "[SHLOK TO SUPPLY — zero private memory/tools/secrets]"
teamRoster: # 5 extensible future slots (empty by policy)
  - { slot: 1, status: "Future team member", role: null, genderPresentation: null, identity: null }
  - { slot: 2, status: "Future team member", role: null, genderPresentation: null, identity: null }
  - { slot: 3, status: "Future team member", role: null, genderPresentation: null, identity: null }
  - { slot: 4, status: "Future team member", role: null, genderPresentation: null, identity: null }
  - { slot: 5, status: "Future team member", role: null, genderPresentation: null, identity: null }
```

---

## 1. Victor — Command Sanctuary (`victor-noctis`)
- **Verified repo status (2026-12-27):** Live & auth-gated (`victor-noctis.vercel.app` `200`; `/api/victor/system` `401`). Multi-surface (Web, Android, Rust/Win32 3D wolf companion).
- **Current MY WORLD label:** `Demo`
- **Owner-to-supply fields:**
  - Final role statement (guide vs. coordinator scope)
  - Personality traits, tone, speaking style, greeting
  - Exact public questions Victor should answer vs. refuse
  - Cross-agent routing allow-list (which public questions Victor may delegate to Yuvi/Thalos/Orion)
  - Visual character direction (final human likeness vs. wolf companion vs. both)
- **Hard privacy boundary:** Never expose owner memories, devices, files, emails, screen capture, or VTE owner tools.
- **Future team slots:** 5 empty slots reserved (`victor-slot-1..5`).

---

## 2. Yuvi — Companion Realm (`yuvi-os`)
- **Verified repo status (2026-12-27):** Live & auth-gated (`yuvi-nine.vercel.app` `200`; `/api/groq` `401`). Recent commits added SaaS/Billing/Super Admin features (**see `D-014`**).
- **Current MY WORLD label:** `Demo`
- **Owner-to-supply fields:**
  - Final public positioning (**Decision `D-014`**: personal assistant vs. agency/multi-tenant OS)
  - Role, responsibilities, personality traits, tone, style
  - Differences from Victor and Thalos (in Shlok's voice)
  - Approved public examples / safe Q&A boundaries
- **Hard privacy boundary:** Never expose tenant data, billing, CRM leads, or API keys.
- **Future team slots:** 5 empty slots reserved (`yuvi-slot-1..5`).

---

## 3. Thalos — Intelligence Citadel (`thalos-bos`)
- **Verified repo status (2026-12-27):** Live & healthy (`thalos-eosin.vercel.app` `200`; Railway `/health/ready` `200`; `/api/auth/status` `200`). 9-agent orchestrator, hybrid `pgvector` RAG, durable worker.
- **Current MY WORLD label:** `Demo`
- **Owner-to-supply fields:**
  - Role, responsibilities, personality traits, tone, style
  - How to describe the 9-agent architecture publicly (without exposing internal prompts)
  - Synthetic business example approved for visitors
- **Hard privacy boundary:** Never expose live leads, outreach history, GST invoices, approvals, or client records.
- **Future team slots:** 5 empty slots reserved (`thalos-slot-1..5`).

---

## 4. Orion — Financial Observatory (`orion-twm`)
- **Verified repo status (2026-12-27):** Pre-production / **backend unreachable (`HTTP 530`)** at `twm-orion.vercel.app/api/v1/health`. Tradosphere Wealth Management project (**see `D-016`**).
- **Current MY WORLD label:** `Preview`
- **Owner-to-supply fields:**
  - Approved non-confidential role description & permission scope (`D-016`)
  - Personality traits, tone, style
  - Synthetic-only example scenario visitors can explore
- **Hard privacy boundary:** **Synthetic data ONLY.** Zero real customer, employee, financial, or KYC data; zero internal endpoints or unapproved Tradosphere branding/screenshots.
- **Future team slots:** 5 empty slots reserved (`orion-slot-1..5`).
