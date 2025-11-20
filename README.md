🎯 Recruiter Pipeline Copilot

AI-assisted GTM workflow prototype built with Cursor, Next.js, and Tailwind

This project explores how AI and automated workflows can support GTM teams — especially recruiters, sales, customer success, and operations — by improving prioritization, reducing manual admin, and accelerating high-leverage actions.

The app lets a recruiter upload a CSV exported from HubSpot and instantly get:

Pipeline overview

Candidate prioritization

Recommended next actions

Draft outreach messages

Clean, simple workflows that reduce time spent on admin

All built using an AI-assisted, vibe-coded workflow in Cursor.

🚀 Why I Built This

This project was part of exploring AI-first product design, specifically:

designing agentic, semi-automated workflows

understanding how AI can support GTM decision-making

rapidly prototyping with AI as a coding partner

turning messy CSV pipeline data into actionable insights

bringing clarity to ambiguous user journeys

It also reflects the kinds of challenges I worked on in previous roles:

At SuperReach: designing CRM + HubSpot automations, GTM activation flows, and recruitment workflows.

At Bain: designing an AI conversational assistant and AI-driven UX interactions.

This prototype combines that experience into a small, testable product.

✨ Features
📥 CSV Upload (HubSpot-friendly)

Upload a CSV containing:

name, role, stage, last_contact_date, score, owner, source, notes


The app parses, cleans, and displays pipeline data.

📊 Summary Cards

Quick insights:

Candidates by stage

Overdue follow-ups

Pipeline health signals

Average days since last contact

🧮 Priority Scoring

A simple scoring model (replaceable with real AI):

Stage weight

Time since last contact

Whether the candidate is a referral

Engagement signals

🧠 Recommended Next Actions

Simulated “agentic” recommendations, such as:

“Send follow-up within 2 days”

“Candidate stalled in stage — move to nurture”

“Schedule hiring manager interview”

📨 Draft Outreach Messages

A candidate detail panel generates:

context-aware email/message drafts

tailored messaging per stage

consistent tone + short, actionable copy

🧩 Clean, Efficient UI

Built with:

Next.js 14

TailwindCSS

React Server Components

Designed for speed, clarity, and GTM usability.

🛠️ Tech Stack

Next.js 14 – App Router

React

TailwindCSS

TypeScript

PapaParse (for CSV handling)

Cursor – AI-assisted coding (vibe-coding)

🏗️ How It Was Built (AI Workflow)

This project was vibe-coded using Cursor:

Described the app in natural language

Cursor generated the UI and logic

Iterated with conversational prompts to refine UX and scoring

Added empty/error states, filtering, UI polish

Tested using sample HubSpot-style CSVs

The goal wasn’t perfect engineering — but rapid, thoughtful, AI-supported UX prototyping.

📦 Getting Started

Clone the repo:

git clone https://github.com/sinazzk/recruiter-pipeline-copilot.git
cd recruiter-pipeline-copilot


Install dependencies:

npm install


Run locally:

npm run dev


Then open:

👉 http://localhost:3000

🧪 Sample CSV

A sample file is included (candidates.csv) in the repo.

You can also paste this directly:

name,role,stage,last_contact_date,score,owner,source,notes
Alice Morgan,Product Designer,Applied,2025-01-10,62,James Li,LinkedIn,"Strong portfolio; needs follow-up"
Ben Turner,Frontend Engineer,Screening,2025-01-06,78,Sarah Patel,Referral,"Referral from internal team"
Chloe Anders,Customer Success Manager,Interview,2025-01-03,85,James Li,Website,"Needs second interview"
...

📸 Screenshots (optional)

(Add screenshots here once you have them)
Place them in /public/screenshots and link them like:

![Dashboard](public/screenshots/dashboard.png)

🌐 Live Demo (optional but recommended)

If deployed via Vercel:

👉 https://recruiter-pipeline-copilot.vercel.app

🧠 What This Demonstrates (for reviewers)

Understanding of GTM workflows (recruitment pipeline, prioritization, follow-ups)

Ability to design AI-powered, agentic experiences

Fast iteration using Cursor and AI-assisted development

Clear UX thinking around:

data parsing

prioritisation

next-action suggestions

message generation

workflow clarity

Strong experience in both AI UX (Bain) and GTM automation (SuperReach)

📬 Contact

Sina Zibakerdar
sinazk.com
linkedin.com/in/sinazk
sinazibakerdar@gmail.com
