import Link from "next/link";
import { ArrowRight, Shield, Brain, FileSearch } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8">
      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
          <Shield className="w-4 h-4" />
          AI-Powered Claim Adjudication
        </div>
        <h1 className="text-5xl font-bold tracking-tight mb-4">
          ClaimLens
          <span className="text-primary"> AI</span>
        </h1>
        <p className="text-xl text-muted-foreground mb-8">
          Validate medical insurance claims with AI-driven analysis of medical
          images, radiology reports, and clinical timelines.
        </p>
        <Link
          href="/upload"
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
        >
          Upload New Case
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Feature cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full">
        <FeatureCard
          icon={<Brain className="w-6 h-6" />}
          title="Image Analysis"
          description="AI-powered analysis of X-ray, CT, and ultrasound images with Grad-CAM heatmap visualization."
        />
        <FeatureCard
          icon={<FileSearch className="w-6 h-6" />}
          title="Report Correlation"
          description="Cross-reference image findings with radiology reports to detect discrepancies."
        />
        <FeatureCard
          icon={<Shield className="w-6 h-6" />}
          title="Risk Scoring"
          description="Composite risk assessment with weighted factors for informed adjudication decisions."
        />
      </div>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="p-6 rounded-xl border bg-card text-card-foreground hover:border-primary/50 transition-colors">
      <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
