"use client";

import type { Candidate, CandidateStage } from "@/types/candidate";
import { summarizeCandidates } from "@/lib/candidates";

interface SummaryCardsProps {
  candidates: Candidate[];
}

export function SummaryCards({ candidates }: SummaryCardsProps) {
  const summary = summarizeCandidates(candidates);

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <SummaryCard label="Active candidates" value={summary.total} trend="vs last week" />
      <SummaryCard label="Need follow-up" value={summary.needingFollowUp} trend=">=7 days since touch" />
      <SummaryCard label="Top stage" value={topStage(summary.byStage)} trend="Most crowded stage" />
      <SummaryCard label="Top owner" value={topOwner(summary.owners)} trend="Largest workload" />
    </div>
  );
}

function SummaryCard({ label, value, trend }: { label: string; value: number | string; trend: string }) {
  return (
    <div className="rounded-2xl bg-white/80 p-4 shadow-sm ring-1 ring-slate-100">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-400">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-slate-900">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{trend}</p>
    </div>
  );
}

function topStage(counts: Record<CandidateStage, number>) {
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  return sorted[0]?.[0] ?? "-";
}

function topOwner(counts: Record<string, number>) {
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  return sorted[0]?.[0] ?? "-";
}
