"use client";

import type { ImageFindings, ReportFindings } from "@mcai/shared";
import { Eye, FileText } from "lucide-react";

interface FindingsPanelProps {
  imageFindings?: ImageFindings;
  reportFindings?: ReportFindings;
}

export function FindingsPanel({ imageFindings, reportFindings }: FindingsPanelProps) {
  return (
    <div className="border rounded-xl p-4 bg-card h-full overflow-y-auto">
      <h3 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">
        Extracted Findings
      </h3>

      {/* Image findings */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <Eye className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium">Image Findings</span>
          {imageFindings && (
            <span className="ml-auto text-xs bg-primary/10 text-primary px-2 py-0.5 rounded">
              {(imageFindings.confidence * 100).toFixed(0)}% conf.
            </span>
          )}
        </div>
        <ul className="space-y-1">
          {imageFindings?.findings.map((f, i) => (
            <li key={i} className="text-sm px-3 py-1.5 rounded bg-muted">
              {f}
            </li>
          )) ?? <li className="text-sm text-muted-foreground">No data</li>}
        </ul>
      </div>

      {/* Report findings */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <FileText className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium">Report Findings</span>
        </div>
        <ul className="space-y-1">
          {reportFindings?.extractedDiagnoses.map((d, i) => (
            <li key={i} className="text-sm px-3 py-1.5 rounded bg-muted">
              {d}
            </li>
          )) ?? <li className="text-sm text-muted-foreground">No data</li>}
        </ul>
        {reportFindings?.summary && (
          <p className="text-xs text-muted-foreground mt-2 italic">
            {reportFindings.summary}
          </p>
        )}
      </div>
    </div>
  );
}
