"use client";

import { useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  generateContestAnalyticsReport,
  getAnalyticsErrorMessage,
  getContestAnalytics,
  isAbortError,
} from "@/lib/analytics-api";
import {
  analyticsExportFilename,
  buildAnalyticsExport,
} from "@/lib/analytics-export";
import { http } from "@/lib/http";
import { loadCurrentUser } from "@/lib/stores/user-store";
import type { ContestAnalytics } from "@/types/analytics";

type Contest = { id: string; name: string };
type ContestListResponse = {
  data: {
    items: Contest[];
    pagination?: { totalPages?: number };
  };
};
type TrendRow = { label: string; count: number };

const ACCESS_DENIED =
  "MSG005: Bạn không có quyền thực hiện thao tác này. / Access denied.";
const AI_UNAVAILABLE =
  "AI không khả dụng; số liệu thống kê vẫn dùng được và có thể xuất báo cáo.";
const TREND_ROW_LIMIT = 5;

function formatRate(count: number, denominator: number): string {
  if (denominator <= 0) return "0%";
  return `${((count / denominator) * 100).toFixed(1)}%`;
}

function TrendPanel({ title, rows }: { title: string; rows: TrendRow[] }) {
  const visibleRows = rows.slice(0, TREND_ROW_LIMIT);
  const maxCount = Math.max(1, ...visibleRows.map((row) => row.count));

  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {visibleRows.length === 0 ? (
          <p role="status" className="text-muted-foreground">
            Chưa có dữ liệu.
          </p>
        ) : (
          visibleRows.map((row, index) => (
            <div key={`${row.label}-${index}`} className="space-y-1">
              <div className="flex justify-between gap-2 text-xs">
                <span className="truncate">{row.label}</span>
                <span className="tabular-nums">{row.count}</span>
              </div>
              <div className="h-2 w-full rounded bg-muted" aria-hidden="true">
                <div
                  className="h-2 rounded bg-primary"
                  style={{ width: `${(row.count / maxCount) * 100}%` }}
                />
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}

export default function ReportsPage() {
  const [contests, setContests] = useState<Contest[]>([]);
  const [contestId, setContestId] = useState("");
  const [analytics, setAnalytics] = useState<ContestAnalytics | null>(null);
  const [loadingContests, setLoadingContests] = useState(true);
  const [loadingAnalytics, setLoadingAnalytics] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [denied, setDenied] = useState(false);
  const [contestError, setContestError] = useState("");
  const [analyticsError, setAnalyticsError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadContests() {
      try {
        const user = await loadCurrentUser();
        if (controller.signal.aborted) return;
        if (user?.role !== "Organizer") {
          setDenied(true);
          setContestError(ACCESS_DENIED);
          return;
        }

        const items: Contest[] = [];
        let page = 1;
        let totalPages = 1;
        while (page <= totalPages) {
          const { data } = await http.get<ContestListResponse>(
            "/api/v1/contests",
            {
              params: { createdBy: user.id, page, limit: 100 },
              signal: controller.signal,
            },
          );
          items.push(...data.data.items);
          totalPages = Math.max(1, data.data.pagination?.totalPages ?? 1);
          page += 1;
        }
        setContests(items);
        setContestId(items[0]?.id ?? "");
      } catch (loadError) {
        if (isAbortError(loadError) || controller.signal.aborted) return;
        setContestError("Không thể tải danh sách cuộc thi.");
      } finally {
        if (!controller.signal.aborted) setLoadingContests(false);
      }
    }

    void loadContests();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!contestId || denied) return;
    const controller = new AbortController();

    async function loadAnalytics() {
      setAnalytics(null);
      setAnalyticsError("");
      setNotice("");
      setLoadingAnalytics(true);
      try {
        const result = await getContestAnalytics(contestId, controller.signal);
        if (controller.signal.aborted) return;
        setAnalytics(result);
      } catch (loadError) {
        if (isAbortError(loadError) || controller.signal.aborted) return;
        setAnalyticsError(getAnalyticsErrorMessage(loadError));
      } finally {
        if (!controller.signal.aborted) setLoadingAnalytics(false);
      }
    }

    void loadAnalytics();
    return () => controller.abort();
  }, [contestId, denied]);

  const exportPayload = useMemo(() => {
    if (!analytics) return null;
    const exported = buildAnalyticsExport(analytics);
    return {
      filename: analyticsExportFilename(contestId),
      href: `data:application/json;charset=utf-8,${encodeURIComponent(
        JSON.stringify(exported, null, 2),
      )}`,
    };
  }, [analytics, contestId]);

  const denominator = analytics?.totals.submissions ?? 0;
  const aiNotice = notice || (analytics && !analytics.report ? AI_UNAVAILABLE : "");

  async function generateReport() {
    if (!contestId) return;
    setGenerating(true);
    setNotice("");
    try {
      const result = await generateContestAnalyticsReport(contestId);
      setAnalytics(result);
      if (!result.report) setNotice(AI_UNAVAILABLE);
    } catch {
      setNotice(AI_UNAVAILABLE);
    } finally {
      setGenerating(false);
    }
  }

  if (denied) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>MSG005 · Access denied</CardTitle>
        </CardHeader>
        <CardContent role="alert" className="text-sm text-destructive">
          {ACCESS_DENIED}
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Thống kê cuộc thi</h1>
        <label
          className="mt-4 block text-sm font-medium"
          htmlFor="analytics-contest"
        >
          Cuộc thi
        </label>
        <select
          className="mt-1 max-w-full rounded-md border bg-background p-2 text-sm"
          id="analytics-contest"
          value={contestId}
          disabled={loadingContests || generating || contests.length === 0}
          onChange={(event) => setContestId(event.target.value)}
        >
          {!contests.length && (
            <option value="">
              {loadingContests ? "Đang tải…" : "Chưa có cuộc thi"}
            </option>
          )}
          {contests.map((contest) => (
            <option key={contest.id} value={contest.id}>
              {contest.name}
            </option>
          ))}
        </select>
      </div>

      {loadingContests && (
        <p role="status" className="text-sm text-muted-foreground">
          Đang tải danh sách cuộc thi…
        </p>
      )}
      {contestError && (
        <p role="alert" className="text-sm text-destructive">
          {contestError}
        </p>
      )}
      {!loadingContests && !contestError && contests.length === 0 && (
        <p role="status" className="text-sm text-muted-foreground">
          Chưa có cuộc thi do bạn tạo.
        </p>
      )}
      {loadingAnalytics && (
        <p role="status" className="text-sm text-muted-foreground">
          Đang tải thống kê…
        </p>
      )}
      {analyticsError && (
        <p role="alert" className="text-sm text-destructive">
          {analyticsError}
        </p>
      )}

      {analytics && (
        <>
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => void generateReport()} disabled={generating}>
              {generating ? "Đang phân tích…" : "Tạo nhận xét AI"}
            </Button>
            {exportPayload && (
              <Button asChild variant="outline">
                <a href={exportPayload.href} download={exportPayload.filename}>
                  Xuất JSON
                </a>
              </Button>
            )}
          </div>

          {aiNotice && (
            <p role="status" className="text-sm text-muted-foreground">
              {aiNotice}
            </p>
          )}

          <Card>
            <CardHeader>
              <CardTitle>{analytics.contest.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <p className="text-muted-foreground">
                Phạm vi: toàn cuộc thi · Mẫu số: {denominator} bài
              </p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <Card size="sm">
                  <CardContent className="space-y-1">
                    <p className="text-xs text-muted-foreground">Tổng bài</p>
                    <p className="text-xl font-semibold tabular-nums">
                      {analytics.totals.submissions}
                    </p>
                  </CardContent>
                </Card>
                <Card size="sm">
                  <CardContent className="space-y-1">
                    <p className="text-xs text-muted-foreground">Cảnh báo AI</p>
                    <p className="text-xl font-semibold tabular-nums">
                      {analytics.totals.aiWarnings}
                    </p>
                  </CardContent>
                </Card>
                <Card size="sm">
                  <CardContent className="space-y-1">
                    <p className="text-xs text-muted-foreground">
                      Tỷ lệ cảnh báo AI
                    </p>
                    <p className="text-xl font-semibold tabular-nums">
                      {formatRate(analytics.totals.aiWarnings, denominator)}
                    </p>
                    <p className="text-xs text-muted-foreground tabular-nums">
                      {analytics.totals.aiWarnings} / {denominator}
                    </p>
                  </CardContent>
                </Card>
                <Card size="sm">
                  <CardContent className="space-y-1">
                    <p className="text-xs text-muted-foreground">Hạng mục</p>
                    <p className="text-xl font-semibold tabular-nums">
                      {analytics.categories.length}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Phân bố trạng thái</CardTitle>
            </CardHeader>
            <CardContent>
              {Object.entries(analytics.totals.byStatus).length === 0 ? (
                <p role="status" className="text-sm text-muted-foreground">
                  Chưa có dữ liệu trạng thái.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="p-2">Trạng thái</th>
                        <th className="p-2">Số bài</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(analytics.totals.byStatus).map(
                        ([status, count]) => (
                          <tr key={status} className="border-b">
                            <td className="p-2">{status}</td>
                            <td className="p-2 tabular-nums">{count}</td>
                          </tr>
                        ),
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Hạng mục</CardTitle>
            </CardHeader>
            <CardContent>
              {analytics.categories.length === 0 ? (
                <p role="status" className="text-sm text-muted-foreground">
                  Chưa có hạng mục.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="p-2">Hạng mục</th>
                        <th className="p-2">Số bài</th>
                        <th className="p-2">Cảnh báo AI</th>
                        <th className="p-2">Tỷ lệ</th>
                      </tr>
                    </thead>
                    <tbody>
                      {analytics.categories.map((category) => (
                        <tr key={category.name} className="border-b">
                          <td className="p-2">{category.name}</td>
                          <td className="p-2 tabular-nums">
                            {category.submissions}
                          </td>
                          <td className="p-2 tabular-nums">
                            {category.aiWarnings}
                          </td>
                          <td className="p-2 tabular-nums">
                            {formatRate(
                              category.aiWarnings,
                              category.submissions,
                            )}{" "}
                            ({category.aiWarnings} / {category.submissions})
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="grid gap-3 md:grid-cols-2">
            <TrendPanel
              title="Film Stocks"
              rows={analytics.filmStocks.map((item) => ({
                label: item.name,
                count: item.count,
              }))}
            />
            <TrendPanel
              title="ISO Distribution"
              rows={analytics.isoDistribution.map((item) => ({
                label: `ISO ${item.iso}`,
                count: item.count,
              }))}
            />
            <TrendPanel
              title="Labs"
              rows={analytics.labs.map((item) => ({
                label: item.name,
                count: item.count,
              }))}
            />
            <TrendPanel
              title="Cameras"
              rows={analytics.cameras.map((item) => ({
                label: item.name,
                count: item.count,
              }))}
            />
          </div>

          {analytics.report && (
            <Card>
              <CardHeader>
                <CardTitle>Nhận xét AI</CardTitle>
              </CardHeader>
              <CardContent className="whitespace-pre-wrap text-sm">
                {analytics.report}
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  );
}
