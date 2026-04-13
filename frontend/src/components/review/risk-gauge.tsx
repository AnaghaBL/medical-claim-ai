"use client";

import type { RiskAssessment } from "@mcai/shared";

interface RiskGaugeProps {
  risk?: RiskAssessment;
}

export function RiskGauge({ risk }: RiskGaugeProps) {
  if (!risk) {
    return (
      <div className="border rounded-xl p-4 bg-card h-full">
        <h3 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">
          Risk Score
        </h3>
        <p className="text-sm text-muted-foreground">No risk data available.</p>
      </div>
    );
  }

  const riskColors: Record<string, string> = {
    low: "text-green-500",
    medium: "text-yellow-500",
    high: "text-orange-500",
    critical: "text-red-500",
  };

  const riskBgColors: Record<string, string> = {
    low: "bg-green-500",
    medium: "bg-yellow-500",
    high: "bg-orange-500",
    critical: "bg-red-500",
  };

  return (
    <div className="border rounded-xl p-4 bg-card h-full">
      <h3 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">
        Risk Score
      </h3>

      {/* Score display */}
      <div className="text-center mb-4">
        <div className={`text-5xl font-bold ${riskColors[risk.riskLevel]}`}>
          {risk.overallScore}
        </div>
        <div className={`text-sm font-semibold uppercase ${riskColors[risk.riskLevel]}`}>
          {risk.riskLevel} risk
        </div>
      </div>

      {/* Score bar */}
      <div className="h-3 bg-muted rounded-full overflow-hidden mb-4">
        <div
          className={`h-full rounded-full transition-all ${riskBgColors[risk.riskLevel]}`}
          style={{ width: `${risk.overallScore}%` }}
        />
      </div>

      {/* Factors */}
      <div className="space-y-2">
        {risk.factors.map((factor, i) => (
          <div key={i} className="text-xs">
            <div className="flex justify-between mb-0.5">
              <span>{factor.name}</span>
              <span className="text-muted-foreground">{factor.score.toFixed(0)}</span>
            </div>
            <div className="h-1 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary/50 rounded-full"
                style={{ width: `${factor.score}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
