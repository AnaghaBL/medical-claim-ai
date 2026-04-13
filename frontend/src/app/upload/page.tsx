"use client";

import { useState } from "react";
import { ImageUploader } from "@/components/upload/image-uploader";
import { ReportInput } from "@/components/upload/report-input";
import { ClaimForm } from "@/components/upload/claim-form";
import { TimelineForm } from "@/components/upload/timeline-form";
import { apiClient } from "@/lib/api-client";
import { useRouter } from "next/navigation";
import { Upload, FileText, ClipboardList, Clock, Loader2 } from "lucide-react";

const STEPS = [
  { id: "image", label: "Medical Image", icon: Upload },
  { id: "report", label: "Radiology Report", icon: FileText },
  { id: "claim", label: "Claim Package", icon: ClipboardList },
  { id: "timeline", label: "Timeline", icon: Clock },
] as const;

export default function UploadPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    imageFile: null as File | null,
    radiologyReport: "",
    claimPackage: {
      claimId: "",
      claimType: "diagnostic_imaging" as const,
      diagnosisCode: "",
      procedureCode: "",
      claimedAmount: 0,
      providerName: "",
      providerNPI: "",
      description: "",
    },
    timeline: {
      admissionDate: "",
      procedureDate: "",
      scanDate: "",
      dischargeDate: "",
      claimSubmissionDate: "",
    },
  });

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const result = await apiClient.analyzeCase(formData);
      router.push(`/review/${result.caseId}`);
    } catch (err) {
      console.error("Failed to submit case:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-2">Upload New Case</h1>
      <p className="text-muted-foreground mb-8">
        Submit medical evidence for AI-powered claim adjudication.
      </p>

      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-8">
        {STEPS.map((s, i) => {
          const Icon = s.icon;
          return (
            <button
              key={s.id}
              onClick={() => setStep(i)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                i === step
                  ? "bg-primary text-primary-foreground"
                  : i < step
                  ? "bg-primary/10 text-primary"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              <Icon className="w-4 h-4" />
              {s.label}
            </button>
          );
        })}
      </div>

      {/* Step content */}
      <div className="border rounded-xl p-6 bg-card">
        {step === 0 && (
          <ImageUploader
            file={formData.imageFile}
            onFileChange={(file) => setFormData({ ...formData, imageFile: file })}
          />
        )}
        {step === 1 && (
          <ReportInput
            value={formData.radiologyReport}
            onChange={(val) => setFormData({ ...formData, radiologyReport: val })}
          />
        )}
        {step === 2 && (
          <ClaimForm
            data={formData.claimPackage}
            onChange={(data) => setFormData({ ...formData, claimPackage: data })}
          />
        )}
        {step === 3 && (
          <TimelineForm
            data={formData.timeline}
            onChange={(data) => setFormData({ ...formData, timeline: data })}
          />
        )}
      </div>

      {/* Navigation */}
      <div className="flex justify-between mt-6">
        <button
          onClick={() => setStep(Math.max(0, step - 1))}
          disabled={step === 0}
          className="px-4 py-2 rounded-lg border text-sm font-medium disabled:opacity-50"
        >
          Previous
        </button>

        {step < STEPS.length - 1 ? (
          <button
            onClick={() => setStep(step + 1)}
            className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium"
          >
            Next Step
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="px-6 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium flex items-center gap-2 disabled:opacity-50"
          >
            {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
            Submit for Analysis
          </button>
        )}
      </div>
    </div>
  );
}
