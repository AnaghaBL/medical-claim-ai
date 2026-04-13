"use client";

import type { CorrelationResult } from "@mcai/shared";
import { CheckCircle, AlertTriangle } from "lucide-react";

interface CorrelationMatrixProps {
  correlation?: CorrelationResult;
}

export function CorrelationMatrix({ correlation }: CorrelationMatrixProps) {
  if (!correlation) {
    return (
      <div className="border rounded-xl p-4 bg-card h-full">
        <h3 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">
          Image–Report Correlation
        </h3>
        <p className="text-sm text-muted-foreground">No correlation data available.</p>
      </div>
    );
  }

  const alignmentPct = (correlation.imageReportAlignment * 100).toFixed(0);

  return (
    <div className="border rounded-xl p-4 bg-card h-full">
      <h3 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">
        Image–Report Correlation
      </h3>

      {/* Alignment bar */}
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span>Alignment Score</span>
          <span className="font-semibold">{alignmentPct}%</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all"
            style={{ width: `${alignmentPct}%` }}
          />
        </div>
      </div>

      {/* Matched findings */}
      {correlation.matchedFindings.length > 0 && (
        <div className="mb-3">
          <p className="text-xs font-medium text-green-500 mb-1 flex items-center gap-1">
            <CheckCircle className="w-3 h-3" /> Matched
          </p>
          <div className="flex flex-wrap gap-1">
            {correlation.matchedFindings.map((f, i) => (
              <span key={i} className="text-xs px-2 py-1 rounded bg-green-500/10 text-green-500">
                {f}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Discrepancies */}
      {correlation.discrepancies.length > 0 && (
        <div>
          <p className="text-xs font-medium text-orange-500 mb-1 flex items-center gap-1">
            <AlertTriangle className="w-3 h-3" /> Discrepancies
          </p>
          <ul className="space-y-1">
            {correlation.discrepancies.map((d, i) => (
              <li key={i} className="text-xs px-2 py-1 rounded bg-orange-500/10 text-orange-500">
                {d}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
