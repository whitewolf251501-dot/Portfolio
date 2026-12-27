# P2 — Owner Decision Register (`D-014`–`D-017`)

**Date:** 2026-12-27  
**Status:** Open — **None silently resolved. Explicit owner approval required for each.**

---

## D-014 — Yuvi Public Positioning
- **Context:** MY WORLD documentation originally described Yuvi as a "personal AI assistant project." However, `D:\yuvi - update\yuvi` commits on 2026-12-24 (`31dd67e`, `1647274`) added multi-tenant SaaS, Billing, Resend approval, and Super Admin features alongside the agency OS.
- **Options:**
  - **A (Recommended):** Frame Yuvi as an **"AI Assistant & Agency Business OS Prototype"** (honest, bridges docs & actual codebase without promising public SaaS sign-up).
  - **B:** Frame Yuvi strictly as a **personal AI assistant** (simplest contrast against Thalos, but omits recent SaaS architecture).
  - **C:** Frame Yuvi as a **multi-tenant SaaS platform** (accurate to code, but shifts tone away from portfolio-first boundaries).
- **Implication:** Controls Yuvi's chamber copy, Workshop card, Compact description, and Q&A grounding.
- **Required approval:** Shlok selects Option A, B, or C.

---

## D-015 — Victor `retargeted_animations.glb` Reuse Approval
- **Context:** `D:\Victor\apps\web\public\retargeted_animations.glb` is **13.26 MB** (SHA-256 `9FC3355C...8E4A`) with 19 verified animation states, **but has no adjacent LICENSE file in `D:\Victor`** and is too heavy uncompressed for initial mobile web loading.
- **Options:**
  - **A (Recommended):** Hold out of MY WORLD MVP until exact license/provenance is confirmed AND asset is Draco/Meshopt-compressed to `< 2 MB` (lazy-loaded only).
  - **B:** Exclude permanently and rely on CC0/MIT public assets or Shlok-supplied final character GLBs.
  - **C:** Approve reuse now (only if Shlok confirms ownership/license permits public web embedding and agrees to compress before bundling).
- **Required approval:** Confirm original license/provenance + Option A, B, or C.

---

## D-016 — Tradosphere (`Orion`, `TWM-App`) & JFS (`JFS-OS`, `JFS-web`) Public Permissions
- **Context:** These are **client/business-associated projects**. Showing real client names, branding, screenshots, or architectural details publicly requires permission and strict privacy hygiene. Orion's live backend is also currently unreachable (`HTTP 530`).
- **Options:**
  - **A (Recommended):** Keep high-level **architectural concept + synthetic-only Preview** with zero real screenshots/client data until written permission is confirmed.
  - **B:** Publish approved screenshots/case studies once Tradosphere and/or Jangid Furniture Studio grant permission.
  - **C:** Anonymize client names (e.g., "Wealth Management Platform", "Furniture Studio CRM") if permission is unavailable.
- **Required approval:** Confirm permission status separately for (1) **Tradosphere / Orion / TWM-App** and (2) **Jangid Furniture Studio / JFS-OS / JFS-web**.

---

## D-017 — Git Repository, Vercel Project & Custom Domain
- **Context:** `D:\portfolio\Portfolio-myworld` currently has **no `.git` directory, no remote repository, no linked Vercel project, and no domain configured**.
- **Options to confirm:**
  - **Git remote:** Create a new private or public repo under `whitewolf251501-dot` or `yugantargrowth-cmyk`?
  - **Hosting:** Vercel project linked to that repo (matches `vercel.json` and `api/` serverless functions).
  - **Domain:** Default `*.vercel.app` preview URL first vs. custom domain (which DNS/registrar?).
- **Required approval:** Repo visibility + GitHub account + Vercel project name + domain decision.
