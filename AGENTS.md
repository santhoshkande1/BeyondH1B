<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# BeyondH1B: Goal & Objective

**Mission:** 
To build an interactive, AI-powered strategy engine that empowers highly-skilled professionals (such as F-1 OPT, H-1B, and L-1 holders) to break free from employer lock-in and long PERM backlogs. It does this by mapping their daily work achievements, foreign credentials, and international experience against the rigorous criteria required for the **O-1A (Individuals with Extraordinary Ability)**, **EB-1A**, and **EB-2 NIW** visas.

**Core Objectives:**
1. **Intake & Analyze:** Ingest the user's professional profile, resume, foreign degrees, and accomplishments.
2. **Visualize:** Map their qualifications against standard USCIS criteria (Publications, Citations, High Salary, Critical Roles, Press, etc.) using interactive analytics and radar charts.
3. **Strategize:** Use Gemini AI to generate a highly specific, actionable roadmap to close any gaps (e.g., providing step-by-step guides on how to join editorial boards or secure press coverage).
4. **Rephrase & Export:** Use AI to rewrite resume bullet points to highlight extraordinary abilities, and export a final strategic dossier.

---

# BeyondH1B: Strict Boundaries

## 1. Do Not Hardcode Sensitive Keys
- Never hardcode the Gemini API key into any source file.
- Always load it via environment variables (e.g., `process.env.GEMINI_API_KEY`).

## 2. API Utilization
- Always use the official `@google/genai` Node SDK for invoking the Gemini models.
- Do not make raw fetch/HTTP requests to the API endpoints.

## 3. Fallback Protocols
- Ensure that if the Gemini API fails, times out, or the rate limit is exceeded, the UI degrades gracefully.
- Provide clear error messages to the user and avoid crashing the Next.js server.

## 4. Legal Disclaimer
- This tool is strictly for analytical and educational purposes.
- Any UI, report, or exported dossier MUST prominently feature the disclaimer: "This tool provides analytical skill mapping and educational guidance, NOT official legal advice."
