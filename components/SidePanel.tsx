"use client";

import type { Candidate } from "@/types/candidate";

interface SidePanelProps {
  candidate: Candidate | null;
  onClose: () => void;
}

export function SidePanel({ candidate, onClose }: SidePanelProps) {
  async function handleCopy() {
    if (!candidate?.draftMessage) return;
    try {
      await navigator.clipboard.writeText(candidate.draftMessage);
    } catch {
      // no-op
    }
  }

  return (
    <div
      className={`fixed inset-y-0 right-0 z-20 w-full max-w-md transform bg-white shadow-2xl transition duration-300 ease-out ${
        candidate ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-400">Candidate</p>
          <p className="text-lg font-semibold text-slate-900">{candidate?.name ?? ""}</p>
        </div>
        <button onClick={onClose} className="rounded-full p-2 text-slate-500 hover:bg-slate-100">
          <span className="sr-only">Close</span>
          ✕
        </button>
      </div>
      {candidate ? (
        <div className="h-full space-y-6 overflow-y-auto px-6 py-6">
          <section>
            <p className="text-xs uppercase tracking-wide text-slate-400">Details</p>
            <dl className="mt-3 space-y-3 text-sm text-slate-600">
              <Detail label="Role" value={candidate.role} />
              <Detail label="Stage" value={candidate.stage} />
              <Detail label="Owner" value={candidate.owner} />
              <Detail label="Score" value={candidate.score.toFixed(1)} />
              <Detail label="Last contact" value={new Date(candidate.last_contact_date).toLocaleDateString()} />
              <Detail label="Notes" value={candidate.notes} />
            </dl>
          </section>
          <section>
            <p className="text-xs uppercase tracking-wide text-slate-400">AI recommended next action</p>
            <p className="mt-2 rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">{candidate.recommendedAction}</p>
          </section>
          <section>
            <p className="text-xs uppercase tracking-wide text-slate-400">Draft message</p>
            <div className="mt-2 rounded-2xl bg-white p-4 text-sm text-slate-700 ring-1 ring-slate-200">
              {candidate.draftMessage}
            </div>
            <button
              onClick={handleCopy}
              className="mt-4 w-full rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-slate-800"
            >
              Copy message
            </button>
          </section>
        </div>
      ) : null}
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <dt className="text-slate-500">{label}</dt>
      <dd className="font-medium text-slate-900">{value}</dd>
    </div>
  );
}
