"use client";

import { useParams } from "next/navigation";
import { useCase } from "@/hooks/use-case";
import { ImageViewer } from "@/components/review/image-viewer";
import { HeatmapOverlay } from "@/components/review/heatmap-overlay";
import { FindingsPanel } from "@/components/review/findings-panel";
import { CorrelationMatrix } from "@/components/review/correlation-matrix";
import { TimelineValidation } from "@/components/review/timeline-validation";
import { RiskGauge } from "@/components/review/risk-gauge";
import { AdjudicationSummary } from "@/components/review/adjudication-summary";
import { Loader2 } from "lucide-react";

export default function CaseReviewPage() {
  const { caseId } = useParams<{ caseId: string }>();
  const { data, isLoading, error } = useCase(caseId);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex items-center justify-center min-h-screen text-destructive">
        Failed to load case data.
      </div>
    );
  }

  const analysis = data.analysisResult;

  return (
    <div className="max-w-7xl mx-auto p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Case Review</h1>
        <p className="text-muted-foreground">
          Claim #{data.claimNumber} · Case {caseId}
        </p>
      </div>

      {/* 7-panel dashboard grid */}
      <div className="grid grid-cols-12 gap-4">
        {/* Row 1: Image + Heatmap + Findings */}
        <div className="col-span-4">
          <ImageViewer imagePath={data.imageFilePath} />
        </div>
        <div className="col-span-4">
          <HeatmapOverlay heatmapBase64={analysis?.imageFindings?.heatmapBase64} />
        </div>
        <div className="col-span-4">
          <FindingsPanel
            imageFindings={analysis?.imageFindings}
            reportFindings={analysis?.reportFindings}
          />
        </div>

        {/* Row 2: Correlation + Timeline */}
        <div className="col-span-6">
          <CorrelationMatrix correlation={analysis?.correlation} />
        </div>
        <div className="col-span-6">
          <TimelineValidation validation={analysis?.timelineValidation} />
        </div>

        {/* Row 3: Risk + Adjudication */}
        <div className="col-span-4">
          <RiskGauge risk={analysis?.riskAssessment} />
        </div>
        <div className="col-span-8">
          <AdjudicationSummary adjudication={analysis?.adjudication} />
        </div>
      </div>
    </div>
  );
}
