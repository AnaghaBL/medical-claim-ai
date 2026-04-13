"use client";

import type { TimelineMetadata } from "@mcai/shared";

interface TimelineFormProps {
  data: TimelineMetadata;
  onChange: (data: TimelineMetadata) => void;
}

export function TimelineForm({ data, onChange }: TimelineFormProps) {
  const update = (field: keyof TimelineMetadata, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Timeline Metadata</h2>
      <p className="text-sm text-muted-foreground mb-6">
        Enter the chronological dates associated with this case.
      </p>

      <div className="grid grid-cols-2 gap-4">
        <DateField label="Admission Date" value={data.admissionDate} onChange={(v) => update("admissionDate", v)} />
        <DateField label="Procedure Date" value={data.procedureDate} onChange={(v) => update("procedureDate", v)} />
        <DateField label="Scan Date" value={data.scanDate} onChange={(v) => update("scanDate", v)} />
        <DateField label="Discharge Date (optional)" value={data.dischargeDate ?? ""} onChange={(v) => update("dischargeDate", v)} />
        <div className="col-span-2">
          <DateField label="Claim Submission Date" value={data.claimSubmissionDate} onChange={(v) => update("claimSubmissionDate", v)} />
        </div>
      </div>
    </div>
  );
}

function DateField({
  label, value, onChange,
}: {
  label: string; value: string; onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      <input
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 border rounded-lg bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
      />
    </div>
  );
}
