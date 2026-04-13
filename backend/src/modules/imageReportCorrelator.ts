// ═══════════════════════════════════════════════════════
// Module — Image-Report Correlator
// ═══════════════════════════════════════════════════════
//
// Cross-references image findings with report findings
// to detect alignment or discrepancies.
//

import type { ImageFindings, ReportFindings, CorrelationResult } from "@mcai/shared";

export const imageReportCorrelator = {
  correlate(image: ImageFindings, report: ReportFindings): CorrelationResult {
    const imageTerms = new Set(image.findings.map((f) => f.toLowerCase()));
    const reportTerms = new Set([
      ...report.extractedDiagnoses.map((d) => d.toLowerCase()),
      ...report.keyPhrases.map((k) => k.toLowerCase()),
    ]);

    // Find overlapping terms
    const matchedFindings: string[] = [];
    const discrepancies: string[] = [];

    for (const term of imageTerms) {
      if (reportTerms.has(term)) {
        matchedFindings.push(term);
      } else {
        discrepancies.push(`Image finding "${term}" not mentioned in report`);
      }
    }

    for (const term of reportTerms) {
      if (!imageTerms.has(term) && !matchedFindings.includes(term)) {
        discrepancies.push(`Report mentions "${term}" but not detected in image`);
      }
    }

    const totalTerms = imageTerms.size + reportTerms.size;
    const alignment = totalTerms > 0 ? (matchedFindings.length * 2) / totalTerms : 1;

    return {
      imageReportAlignment: Math.min(1, alignment),
      matchedFindings,
      discrepancies,
      confidence: image.confidence * alignment,
    };
  },
};
