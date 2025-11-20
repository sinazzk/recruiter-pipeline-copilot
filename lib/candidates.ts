import type { Candidate, CandidateStage } from "@/types/candidate";

const STAGE_PROMPTS: Record<CandidateStage, { action: string; message: (candidate: Candidate) => string }> = {
  Sourced: {
    action: "Send a friendly intro and confirm interest.",
    message: (candidate) =>
      `Hi ${candidate.name}, I came across your background for the ${candidate.role} role and would love to share why the team is excited. Do you have 15 minutes this week to connect?`
  },
  Screen: {
    action: "Schedule the initial recruiter screen.",
    message: (candidate) =>
      `Hi ${candidate.name}, thanks again for exploring ${candidate.role}. I have a few slots for an intro call — would ${formatSlot()} work for you?`
  },
  Interview: {
    action: "Prep the candidate for the upcoming panel interview.",
    message: (candidate) =>
      `Hi ${candidate.name}, excited for you to meet the panel next. I attached a short prep doc so you know who you'll speak with and how to shine. Let me know if any questions.`
  },
  Offer: {
    action: "Nudge on offer details and timeline.",
    message: (candidate) =>
      `Hi ${candidate.name}, following up on the ${candidate.role} offer. Happy to clarify comp or start-date details — could we connect later today?`
  },
  Hired: {
    action: "Send congratulations and onboarding next steps.",
    message: (candidate) =>
      `Hi ${candidate.name}, thrilled you'll be joining! Expect onboarding details soon — meanwhile let me know anything you need to hit the ground running.`
  },
  Archived: {
    action: "Close the loop politely and keep the door open.",
    message: (candidate) =>
      `Hi ${candidate.name}, thank you for your time in the ${candidate.role} process. While we're pausing for now, I'd love to stay in touch for future roles.`
  }
};

function formatSlot(): string {
  const now = new Date();
  now.setDate(now.getDate() + 1);
  return new Intl.DateTimeFormat("en", { weekday: "long", hour: "numeric" }).format(now);
}

export function enrichCandidate(raw: Omit<Candidate, "recommendedAction" | "draftMessage">): Candidate {
  const template = STAGE_PROMPTS[raw.stage];
  return {
    ...raw,
    recommendedAction: template.action,
    draftMessage: template.message(raw as Candidate)
  };
}

export function summarizeCandidates(candidates: Candidate[]) {
  const total = candidates.length;
  const byStage = candidates.reduce<Record<CandidateStage, number>>((acc, candidate) => {
    acc[candidate.stage] = (acc[candidate.stage] || 0) + 1;
    return acc;
  }, {
    Sourced: 0,
    Screen: 0,
    Interview: 0,
    Offer: 0,
    Hired: 0,
    Archived: 0
  });

  const owners = candidates.reduce<Record<string, number>>((acc, candidate) => {
    acc[candidate.owner] = (acc[candidate.owner] || 0) + 1;
    return acc;
  }, {});

  const needingFollowUp = candidates.filter((candidate) => daysSince(candidate.last_contact_date) >= 7).length;

  return { total, byStage, owners, needingFollowUp };
}

function daysSince(dateString: string) {
  const now = new Date();
  const then = new Date(dateString);
  const diff = now.getTime() - then.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export const SAMPLE_PIPELINE: Candidate[] = [
  {
    name: "Alex Rivera",
    role: "Senior Product Manager",
    stage: "Interview",
    last_contact_date: "2025-11-12",
    score: 8.6,
    owner: "Nina",
    notes: "Strong product sense, needs comp alignment",
    recommendedAction: "",
    draftMessage: ""
  },
  {
    name: "Priya Patel",
    role: "Fullstack Engineer",
    stage: "Screen",
    last_contact_date: "2025-11-08",
    score: 7.9,
    owner: "Marcus",
    notes: "Prefers remote, has competing offer",
    recommendedAction: "",
    draftMessage: ""
  },
  {
    name: "Jordan Lee",
    role: "Design Lead",
    stage: "Offer",
    last_contact_date: "2025-11-10",
    score: 9.1,
    owner: "Nina",
    notes: "Very interested, wants leadership clarity",
    recommendedAction: "",
    draftMessage: ""
  }
].map((candidate) => enrichCandidate(candidate));

export const CANDIDATE_STAGES: CandidateStage[] = [
  "Sourced",
  "Screen",
  "Interview",
  "Offer",
  "Hired",
  "Archived"
];
