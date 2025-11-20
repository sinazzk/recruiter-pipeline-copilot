# Recruiter Pipeline Copilot

A lightweight Next.js dashboard that ingests recruiter pipeline CSV exports and gives a clean view with filters, summary metrics, and AI-style guidance for each candidate.

## Features

- Upload pipeline CSVs (columns: `name, role, stage, last_contact_date, score, owner, notes`).
- Automatic parsing + enrichment to simulate "AI" recommended next actions and draft outreach copy.
- Clean summary metrics highlighting total candidates, stale contacts, busiest stage, and most-loaded owner.
- Filters for stage and owner, plus a searchable table.
- Side panel with candidate details and a generated outreach draft.
- Ships with sample data so you can explore the UI before uploading.

## Getting started

```bash
cd /Users/sinazibakerdar/Documents/SINA/Apply/X/Hobspot/ai-project/recruiter-pipeline-copilot
npm install
npm run dev
```

Then open http://localhost:3000 to use the app.

### CSV tips

- Ensure the header row matches the expected column names (case-insensitive).
- Dates should be ISO strings or values the browser can parse (e.g., `2025-11-01`).
- Scores are numeric; non-numeric values default to `0`.

## Tech stack

- Next.js 14 (App Router)
- React 18 + TypeScript
- Tailwind CSS 3
- PapaParse for CSV ingestion

Feel free to customize the styling, extend the metrics, or wire it to a real AI backend.
