"use client";

import type { ReactNode } from "react";
import type { Candidate } from "@/types/candidate";

interface CandidateTableProps {
  candidates: Candidate[];
  onSelect: (candidate: Candidate) => void;
  emptyState?: ReactNode;
}

export function CandidateTable({ candidates, onSelect, emptyState }: CandidateTableProps) {
  if (candidates.length === 0 && emptyState) {
    return (
      <div className="flex min-h-[320px] items-center justify-center rounded-3xl bg-white/90 shadow-sm ring-1 ring-slate-100">
        {emptyState}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl bg-white/90 shadow-sm ring-1 ring-slate-100">
      <div className="bg-brand-500 px-6 py-4 text-white">
        <p className="text-xs uppercase tracking-[0.3em] text-white/70">Pipeline Board</p>
        <p className="text-xl font-semibold">People in progress</p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-xs uppercase tracking-[0.2em] text-slate-400">
              <th className="px-6 py-3">Candidate</th>
              <th className="px-6 py-3">Role</th>
              <th className="px-6 py-3">Stage</th>
              <th className="px-6 py-3">Last contact</th>
              <th className="px-6 py-3 text-right">Score</th>
              <th className="px-6 py-3">Owner</th>
              <th className="px-6 py-3">Next action</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {candidates.map((candidate, index) => (
              <tr
                key={`${candidate.name}-${candidate.role}`}
                className={`group cursor-pointer border-b border-slate-100 last:border-0 transition ${
                  index % 2 === 0 ? "bg-white" : "bg-slate-50/70"
                } hover:bg-brand-50/40`}
                onClick={() => onSelect(candidate)}
              >
                <td className="px-6 py-4 font-semibold text-slate-900">{candidate.name}</td>
                <td className="px-6 py-4 text-slate-600">{candidate.role}</td>
                <td className="px-6 py-4">
                  <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                    {candidate.stage}
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-600">{formatDate(candidate.last_contact_date)}</td>
                <td className="px-6 py-4 text-right font-semibold text-slate-900">{candidate.score.toFixed(1)}</td>
                <td className="px-6 py-4 text-slate-600">{candidate.owner}</td>
                <td className="px-6 py-4 text-slate-600">{candidate.recommendedAction}</td>
                <td className="px-4 py-4 text-right text-slate-400">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide group-hover:text-brand-600">
                    View <span aria-hidden="true">→</span>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}
