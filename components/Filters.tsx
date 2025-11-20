"use client";

interface FiltersProps {
  stages: string[];
  owners: string[];
  selectedStage: string;
  selectedOwner: string;
  onStageChange: (value: string) => void;
  onOwnerChange: (value: string) => void;
  onReset: () => void;
}

export function Filters({
  stages,
  owners,
  selectedStage,
  selectedOwner,
  onStageChange,
  onOwnerChange,
  onReset
}: FiltersProps) {
  return (
    <div className="flex flex-wrap items-end gap-4">
      <SelectField label="Stage" value={selectedStage} onChange={onStageChange} options={["All", ...stages]} />
      <SelectField label="Owner" value={selectedOwner} onChange={onOwnerChange} options={["All", ...owners]} />
      <button
        onClick={onReset}
        className="ml-auto rounded-full border border-transparent px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-slate-200"
      >
        Reset
      </button>
    </div>
  );
}

function SelectField({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <label className="flex flex-col text-sm text-slate-500">
      {label}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 w-44 rounded-2xl border border-slate-200 bg-white/70 px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
