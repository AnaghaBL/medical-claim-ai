"use client";

import type { TimelineValidation as TimelineValidationType } from "@mcai/shared";
import { CheckCircle, AlertTriangle, XCircle } from "lucide-react";

interface TimelineValidationProps {
  validation?: TimelineValidationType;
}

export function TimelineValidation({ validation }: TimelineValidationProps) {
  if (!validation) {
    return (
      <div className="border rounded-xl p-4 bg-card h-full">
        <h3 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">
          Timeline Validation
        </h3>
        <p className="text-sm text-muted-foreground">No timeline data available.</p>
      </div>
    );
  }

  return (
    <div className="border rounded-xl p-4 bg-card h-full">
      <h3 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">
        Timeline Validation
      </h3>

      <div className="flex items-center gap-2 mb-4">
        {validation.isValid ? (
          <CheckCircle className="w-5 h-5 text-green-500" />
        ) : (
          <XCircle className="w-5 h-5 text-red-500" />
        )}
        <span className="text-sm font-medium">
          {validation.isValid ? "Timeline is valid" : "Timeline has issues"}
        </span>
        <span className="ml-auto text-xs bg-muted px-2 py-0.5 rounded">
          Score: {(validation.chronologyScore * 100).toFixed(0)}%
        </span>
      </div>

      {validation.flags.length > 0 ? (
        <ul className="space-y-2">
          {validation.flags.map((flag, i) => (
            <li
              key={i}
              className={`flex items-start gap-2 text-sm p-2 rounded ${
                flag.type === "error"
                  ? "bg-red-500/10 text-red-500"
                  : "bg-yellow-500/10 text-yellow-500"
              }`}
            >
              {flag.type === "error" ? (
                <XCircle className="w-4 h-4 mt-0.5 shrink-0" />
              ) : (
                <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
              )}
              <div>
                <span className="font-medium">{flag.field}:</span> {flag.message}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-green-500">All timeline checks passed.</p>
      )}
    </div>
  );
}
