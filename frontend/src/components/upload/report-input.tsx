"use client";

interface ReportInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function ReportInput({ value, onChange }: ReportInputProps) {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Radiology Report</h2>
      <p className="text-sm text-muted-foreground mb-4">
        Paste or type the radiology report associated with this case.
      </p>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="FINDINGS: The lungs are clear bilaterally. No pleural effusion or pneumothorax. The cardiac silhouette is within normal limits..."
        className="w-full h-64 p-4 border rounded-lg bg-background text-sm font-mono resize-none focus:outline-none focus:ring-2 focus:ring-primary"
      />

      <p className="text-xs text-muted-foreground mt-2">
        {value.length} characters
      </p>
    </div>
  );
}
