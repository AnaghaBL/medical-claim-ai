import Link from "next/link";
import { FileSearch, Clock, AlertTriangle, CheckCircle } from "lucide-react";

// Placeholder case list — will be fetched from backend
const MOCK_CASES = [
  { id: "1", claimNumber: "CLM-2024-001", status: "REVIEW", riskLevel: "LOW", createdAt: "2024-01-15" },
  { id: "2", claimNumber: "CLM-2024-002", status: "FLAGGED", riskLevel: "HIGH", createdAt: "2024-01-14" },
  { id: "3", claimNumber: "CLM-2024-003", status: "APPROVED", riskLevel: "LOW", createdAt: "2024-01-13" },
];

export default function ReviewListPage() {
  return (
    <div className="max-w-6xl mx-auto p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Case Review Dashboard</h1>
          <p className="text-muted-foreground">Review analyzed medical claim cases.</p>
        </div>
        <Link
          href="/upload"
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium"
        >
          + New Case
        </Link>
      </div>

      <div className="border rounded-xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left px-4 py-3 text-sm font-medium">Claim #</th>
              <th className="text-left px-4 py-3 text-sm font-medium">Status</th>
              <th className="text-left px-4 py-3 text-sm font-medium">Risk</th>
              <th className="text-left px-4 py-3 text-sm font-medium">Date</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {MOCK_CASES.map((c) => (
              <tr key={c.id} className="border-t hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 text-sm font-mono">{c.claimNumber}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={c.status} />
                </td>
                <td className="px-4 py-3">
                  <RiskBadge level={c.riskLevel} />
                </td>
                <td className="px-4 py-3 text-sm text-muted-foreground">{c.createdAt}</td>
                <td className="px-4 py-3">
                  <Link
                    href={`/review/${c.id}`}
                    className="text-sm text-primary hover:underline"
                  >
                    View →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    REVIEW: "bg-yellow-500/10 text-yellow-500",
    APPROVED: "bg-green-500/10 text-green-500",
    DENIED: "bg-red-500/10 text-red-500",
    FLAGGED: "bg-orange-500/10 text-orange-500",
    ANALYZING: "bg-blue-500/10 text-blue-500",
  };

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium ${styles[status] ?? "bg-muted"}`}>
      {status}
    </span>
  );
}

function RiskBadge({ level }: { level: string }) {
  const styles: Record<string, string> = {
    LOW: "text-green-500",
    MEDIUM: "text-yellow-500",
    HIGH: "text-orange-500",
    CRITICAL: "text-red-500",
  };

  return <span className={`text-xs font-semibold ${styles[level] ?? ""}`}>{level}</span>;
}
