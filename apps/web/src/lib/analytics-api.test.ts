import { describe, expect, test } from "bun:test";

import {
  analyticsExportFilename,
  buildAnalyticsExport,
} from "@/lib/analytics-export";
import {
  getAnalyticsErrorMessage,
  unwrapAnalyticsData,
} from "@/lib/analytics-api";
import type { ContestAnalytics } from "@/types/analytics";

const analytics: ContestAnalytics = {
  contest: { id: "contest-1", name: "Analog 2026" },
  totals: {
    submissions: 3,
    aiWarnings: 1,
    byStatus: { VERIFIED: 2, FLAGGED: 1 },
  },
  categories: [
    {
      name: "Street",
      submissions: 3,
      aiWarnings: 1,
      byStatus: { VERIFIED: 2, FLAGGED: 1 },
    },
  ],
  filmStocks: [{ name: "Kodak Portra 400", count: 2 }],
  isoDistribution: [{ iso: 400, count: 3 }],
  labs: [{ name: "Lab Saigon", count: 2 }],
  cameras: [{ name: "Leica M6", count: 3 }],
  report: null,
};

describe("unwrapAnalyticsData", () => {
  test("returns data from envelope", () => {
    expect(
      unwrapAnalyticsData({
        data: {
          code: 200,
          message: "ok",
          data: analytics,
          error: null,
        },
      }),
    ).toEqual(analytics);
  });

  test("throws when data is null", () => {
    expect(() =>
      unwrapAnalyticsData({
        data: {
          code: 200,
          message: "ok",
          data: null,
          error: null,
        },
      }),
    ).toThrow();
  });
});

describe("buildAnalyticsExport", () => {
  test("builds export with scope, denominator and rounded aiWarningRate", () => {
    const exported = buildAnalyticsExport(analytics, "2026-11-28T10:00:00.000Z");

    expect(exported.schemaVersion).toBe(1);
    expect(exported.generatedAt).toBe("2026-11-28T10:00:00.000Z");
    expect(exported.scope).toEqual({
      contestId: "contest-1",
      contestName: "Analog 2026",
      category: "ALL",
    });
    expect(exported.denominator).toEqual({
      submissions: 3,
      aiWarnings: 1,
      aiWarningRate: 33.33,
    });
    expect(exported.analytics).toEqual(analytics);
  });

  test("exports report null and rate 0 when denominator is 0", () => {
    const exported = buildAnalyticsExport({
      ...analytics,
      totals: { submissions: 0, aiWarnings: 0, byStatus: {} },
      categories: [],
      report: null,
    });

    expect(exported.denominator.aiWarningRate).toBe(0);
    expect(exported.analytics.report).toBeNull();
  });
});

describe("getAnalyticsErrorMessage", () => {
  test("maps 400/403/404 and fallback", () => {
    expect(getAnalyticsErrorMessage({ response: { status: 400 } })).toBe(
      "ID cuộc thi không hợp lệ.",
    );
    expect(getAnalyticsErrorMessage({ response: { status: 403 } })).toBe(
      "MSG005: Bạn không có quyền thực hiện thao tác này. / Access denied.",
    );
    expect(getAnalyticsErrorMessage({ response: { status: 404 } })).toBe(
      "Không tìm thấy cuộc thi hoặc ngoài phạm vi quản lý.",
    );
    expect(
      getAnalyticsErrorMessage({
        response: { status: 500, data: { message: "Boom" } },
      }),
    ).toBe("Boom");
    expect(getAnalyticsErrorMessage({ message: "fallback" })).toBe("fallback");
  });
});

describe("analyticsExportFilename", () => {
  test("sanitizes id and formats date", () => {
    expect(
      analyticsExportFilename("contest/1:2", "2026-11-28T10:00:00.000Z"),
    ).toBe("contest-contest-1-2-analytics-2026-11-28.json");
  });
});
