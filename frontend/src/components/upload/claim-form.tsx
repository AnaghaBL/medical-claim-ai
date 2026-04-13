"use client";

import type { ClaimPackage } from "@mcai/shared";

interface ClaimFormProps {
  data: ClaimPackage;
  onChange: (data: ClaimPackage) => void;
}

export function ClaimForm({ data, onChange }: ClaimFormProps) {
  const update = (field: keyof ClaimPackage, value: string | number) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Claim Package</h2>
      <p className="text-sm text-muted-foreground mb-6">
        Enter the insurance claim details.
      </p>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Claim ID" value={data.claimId} onChange={(v) => update("claimId", v)} placeholder="CLM-2024-001" />
        <Field label="Claim Type" value={data.claimType} onChange={(v) => update("claimType", v as any)} type="select"
          options={["diagnostic_imaging", "surgical", "therapeutic", "emergency", "follow_up"]}
        />
        <Field label="Diagnosis Code (ICD-10)" value={data.diagnosisCode} onChange={(v) => update("diagnosisCode", v)} placeholder="J18.9" />
        <Field label="Procedure Code (CPT)" value={data.procedureCode} onChange={(v) => update("procedureCode", v)} placeholder="71046" />
        <Field label="Claimed Amount ($)" value={String(data.claimedAmount)} onChange={(v) => update("claimedAmount", Number(v))} type="number" placeholder="5000" />
        <Field label="Provider Name" value={data.providerName} onChange={(v) => update("providerName", v)} placeholder="Dr. Smith Radiology" />
        <Field label="Provider NPI" value={data.providerNPI} onChange={(v) => update("providerNPI", v)} placeholder="1234567890" />
        <div className="col-span-2">
          <Field label="Description" value={data.description} onChange={(v) => update("description", v)} placeholder="Chest X-ray for suspected pneumonia..." />
        </div>
      </div>
    </div>
  );
}

function Field({
  label, value, onChange, placeholder, type = "text", options,
}: {
  label: string; value: string; onChange: (v: string) => void;
  placeholder?: string; type?: string; options?: string[];
}) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      {type === "select" ? (
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2 border rounded-lg bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        >
          {options?.map((opt) => (
            <option key={opt} value={opt}>
              {opt.replace(/_/g, " ")}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-3 py-2 border rounded-lg bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        />
      )}
    </div>
  );
}
