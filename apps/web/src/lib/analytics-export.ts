import type { ContestAnalytics } from "@/types/analytics";

export type AnalyticsExportScope = {
  contestId: string;
  contestName: string;
  category: "ALL";
};

export type AnalyticsExportDenominator = {
  submissions: number;
  aiWarnings: number;
  aiWarningRate: number;
};

export type AnalyticsExport = {
  schemaVersion: 1;
  generatedAt: string;
  scope: AnalyticsExportScope;
  denominator: AnalyticsExportDenominator;
  analytics: ContestAnalytics;
};

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

function sanitizeContestId(contestId: string): string {
  const sanitized = contestId
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return sanitized || "unknown";
}

function toExportDate(generatedAt: string): string {
  const parsed = new Date(generatedAt);
  const date = Number.isNaN(parsed.getTime()) ? new Date() : parsed;
  return date.toISOString().slice(0, 10);
}

export function buildAnalyticsExport(
  analytics: ContestAnalytics,
  generatedAt = new Date().toISOString(),
): AnalyticsExport {
  const submissions = analytics.totals.submissions;
  const aiWarnings = analytics.totals.aiWarnings;
  const aiWarningRate =
    submissions > 0 ? round2((aiWarnings / submissions) * 100) : 0;

  return {
    schemaVersion: 1,
    generatedAt,
    scope: {
      contestId: analytics.contest.id,
      contestName: analytics.contest.name,
      category: "ALL",
    },
    denominator: {
      submissions,
      aiWarnings,
      aiWarningRate,
    },
    analytics,
  };
}

export function analyticsExportFilename(
  contestId: string,
  generatedAt?: string,
): string {
  const safeContestId = sanitizeContestId(contestId);
  const date = toExportDate(generatedAt ?? new Date().toISOString());
  return `contest-${safeContestId}-analytics-${date}.json`;
}
