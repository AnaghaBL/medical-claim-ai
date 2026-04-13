"use client";

import type { AdjudicationSummary as AdjudicationType } from "@mcai/shared";
import { CheckCircle, XCircle, AlertTriangle } from "lucide-react";

interface AdjudicationSummaryProps {
  adjudication?: AdjudicationType;
}

export function AdjudicationSummary({ adjudication }: AdjudicationSummaryProps) {
  if (!adjudication) {
    return (
      <div className="border rounded-xl p-4 bg-card h-full">
        <h3 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">
          Adjudication Summary
        </h3>
        <p className="text-sm text-muted-foreground">No adjudication data available.</p>
      </div>
    );
  }

  const recIcon = {
    approve: <CheckCircle className="w-6 h-6 text-green-500" />,
    deny: <XCircle className="w-6 h-6 text-red-500" />,
    review: <AlertTriangle className="w-6 h-6 text-yellow-500" />,
  };

  const recColor = {
    approve: "text-green-500 bg-green-500/10",
    deny: "text-red-500 bg-red-500/10",
    review: "text-yellow-500 bg-yellow-500/10",
  };

  return (
    <div className="border rounded-xl p-4 bg-card h-full">
      <h3 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">
        Adjudication Summary
      </h3>

      {/* Recommendation badge */}
      <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg mb-4 ${recColor[adjudication.recommendation]}`}>
        {recIcon[adjudication.recommendation]}
        <span className="font-semibold uppercase">{adjudication.recommendation}</span>
        <span className="text-xs opacity-70">
          ({(adjudication.confidence * 100).toFixed(0)}% confidence)
        </span>
      </div>

      {/* Reasoning */}
      {adjudication.reasoning.length > 0 && (
        <div className="mb-3">
          <p className="text-xs font-medium mb-1 text-muted-foreground">Reasoning</p>
          <ul className="space-y-1">
            {adjudication.reasoning.map((r, i) => (
              <li key={i} className="text-sm flex items-start gap-2">
                <span className="text-muted-foreground">•</span>
                {r}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Flags */}
      {adjudication.flags.length > 0 && (
        <div>
          <p className="text-xs font-medium mb-1 text-muted-foreground">Flags</p>
          <div className="flex flex-wrap gap-1">
            {adjudication.flags.map((f, i) => (
              <span key={i} className="text-xs px-2 py-1 rounded bg-orange-500/10 text-orange-500">
                {f}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
