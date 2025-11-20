export type CandidateStage =
  | "Sourced"
  | "Screen"
  | "Interview"
  | "Offer"
  | "Hired"
  | "Archived";

export interface Candidate {
  name: string;
  role: string;
  stage: CandidateStage;
  last_contact_date: string;
  score: number;
  owner: string;
  notes: string;
  recommendedAction: string;
  draftMessage: string;
}
