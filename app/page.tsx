"use client";

import Papa from "papaparse";
import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import { Candidate, CandidateStage } from "@/types/candidate";
import { CandidateTable } from "@/components/CandidateTable";
import { Filters } from "@/components/Filters";
import { SidePanel } from "@/components/SidePanel";
import { SummaryCards } from "@/components/SummaryCards";
import { CANDIDATE_STAGES, SAMPLE_PIPELINE, enrichCandidate } from "@/lib/candidates";

const REQUIRED_COLUMNS = ["name", "role", "stage", "last_contact_date", "score", "owner", "notes"];
type DataSource = "none" | "sample" | "upload";

export default function Home() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [stageFilter, setStageFilter] = useState("All");
  const [ownerFilter, setOwnerFilter] = useState("All");
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dataSource, setDataSource] = useState<DataSource>("none");

  const owners = useMemo(() => Array.from(new Set(candidates.map((candidate) => candidate.owner))), [candidates]);
  const filteredCandidates = useMemo(() => {
    return candidates.filter((candidate) => {
      const stageMatches = stageFilter === "All" || candidate.stage === stageFilter;
      const ownerMatches = ownerFilter === "All" || candidate.owner === ownerFilter;
      return stageMatches && ownerMatches;
    });
  }, [candidates, ownerFilter, stageFilter]);

  function handleUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete(results) {
        const normalizedFields = (results.meta.fields ?? []).map((field) => field?.trim().toLowerCase());
        const missingColumns = REQUIRED_COLUMNS.filter((column) => !normalizedFields.includes(column));

        if (missingColumns.length > 0) {
          setCandidates([]);
          setSelectedCandidate(null);
          setDataSource("none");
          setError(`CSV is missing required columns: ${missingColumns.join(", ")}`);
          return;
        }

        const parsedCandidates = (results.data as Record<string, string>[])
          .map(toCandidate)
          .filter(Boolean) as Candidate[];

        if (parsedCandidates.length === 0) {
          setError("No candidate rows found. Double-check the CSV headings.");
          setCandidates([]);
          setSelectedCandidate(null);
          setDataSource("none");
          return;
        }

        setCandidates(parsedCandidates);
        setSelectedCandidate(parsedCandidates[0] ?? null);
        setError(null);
        setDataSource("upload");
      },
      error(parseError) {
        setError(parseError.message);
      }
    });
  }

  function handleSampleLoad() {
    setCandidates(SAMPLE_PIPELINE);
    setSelectedCandidate(SAMPLE_PIPELINE[0] ?? null);
    setError(null);
    setDataSource("sample");
  }

  function resetFilters() {
    setStageFilter("All");
    setOwnerFilter("All");
  }

  function toCandidate(row: Record<string, string | undefined>): Candidate | null {
    if (!row.name) return null;

    const normalizedStage = normalizeStage(row.stage);
    const base = {
      name: row.name.trim(),
      role: row.role?.trim() || "Role pending",
      stage: normalizedStage,
      last_contact_date: normalizeDate(row.last_contact_date),
      score: Number(row.score) || 0,
      owner: row.owner?.trim() || "Unassigned",
      notes: row.notes?.trim() || ""
    };

    return enrichCandidate(base);
  }

  function normalizeStage(value?: string): CandidateStage {
    const match = CANDIDATE_STAGES.find((stage) => stage.toLowerCase() === value?.trim().toLowerCase());
    return match ?? "Sourced";
  }

  function normalizeDate(value?: string) {
    if (!value) return new Date().toISOString();
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) return new Date().toISOString();
    return parsed.toISOString();
  }

  const tableEmptyState =
    dataSource === "none"
      ? (
          <EmptyState
            title="No CSV uploaded yet"
            description="Upload a pipeline export to populate this dashboard, or preview it with sample data."
            action={
              <button
                onClick={handleSampleLoad}
                className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-slate-300"
              >
                Load sample pipeline
              </button>
            }
          />
        )
      : filteredCandidates.length === 0
        ? (
            <EmptyState
              title="No candidates match these filters"
              description="Try selecting another stage or owner to widen your view."
              action={
                <button
                  onClick={resetFilters}
                  className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-slate-300"
                >
                  Reset filters
                </button>
              }
            />
          )
        : undefined;

  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-8 px-4 py-10">
      <header className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Recruiter Pipeline Copilot</p>
        <h1 className="text-3xl font-semibold text-slate-900 sm:text-4xl">Clarity for every recruiting pipeline.</h1>
        <p className="text-base text-slate-600">Upload your latest CSV export, filter by stage or owner, and let the assistant surface the next best move.</p>
      </header>

      <section className="rounded-3xl bg-white/80 p-6 shadow-sm ring-1 ring-slate-100">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <div>
            <p className="text-sm font-medium text-slate-900">Upload a pipeline CSV</p>
            <p className="text-sm text-slate-500">Columns expected: name, role, stage, last_contact_date, score, owner, notes.</p>
          </div>
          <label className="lg:ml-auto inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-600">
            <input type="file" accept=".csv" onChange={handleUpload} className="hidden" />
            Upload CSV
          </label>
        </div>
        {error && <p className="mt-4 rounded-2xl bg-red-50 px-4 py-2 text-sm text-red-600">{error}</p>}
        <div className="mt-6 border-t border-slate-100 pt-4">
          <Filters
            stages={CANDIDATE_STAGES}
            owners={owners}
            selectedStage={stageFilter}
            selectedOwner={ownerFilter}
            onStageChange={setStageFilter}
            onOwnerChange={setOwnerFilter}
            onReset={() => {
              setStageFilter("All");
              setOwnerFilter("All");
            }}
          />
        </div>
      </section>

      <SummaryCards candidates={filteredCandidates} />

      <CandidateTable candidates={filteredCandidates} onSelect={setSelectedCandidate} emptyState={tableEmptyState} />

      <SidePanel candidate={selectedCandidate} onClose={() => setSelectedCandidate(null)} />
    </main>
  );
}

function EmptyState({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return (
    <div className="text-center">
      <p className="text-base font-semibold text-slate-900">{title}</p>
      <p className="mt-2 text-sm text-slate-500">{description}</p>
      {action ? <div className="mt-4 flex justify-center">{action}</div> : null}
    </div>
  );
}
