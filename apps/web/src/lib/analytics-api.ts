import { http } from "@/lib/http/client";
import type { AnalyticsEnvelope, ContestAnalytics } from "@/types/analytics";

const MSG005 = "MSG005: Bạn không có quyền thực hiện thao tác này. / Access denied.";

type ApiError = {
  code?: string;
  name?: string;
  message?: string;
  response?: {
    status?: number;
    data?: unknown;
  };
};

function asApiError(error: unknown): ApiError {
  return (error ?? {}) as ApiError;
}

function extractApiMessage(payload: unknown): string {
  if (typeof payload === "string") return payload;
  if (payload && typeof payload === "object") {
    const candidate = payload as {
      message?: unknown;
      error?: unknown;
    };
    if (typeof candidate.message === "string") return candidate.message;
    if (typeof candidate.error === "string") return candidate.error;
    if (candidate.error && typeof candidate.error === "object") {
      const nested = candidate.error as { message?: unknown };
      if (typeof nested.message === "string") return nested.message;
    }
  }
  return "";
}

export function unwrapAnalyticsData<T>(response: {
  data: AnalyticsEnvelope<T>;
}): T {
  if (response.data.data === null) {
    throw new Error("Analytics response data is null");
  }
  return response.data.data;
}

export function isAbortError(error: unknown): boolean {
  const apiError = asApiError(error);
  return (
    apiError.code === "ERR_CANCELED" ||
    apiError.name === "AbortError" ||
    apiError.name === "CanceledError"
  );
}

export function getAnalyticsErrorMessage(error: unknown): string {
  const apiError = asApiError(error);
  const status = apiError.response?.status;
  const apiMessage =
    extractApiMessage(apiError.response?.data) || apiError.message || "";

  if (status === 400) return "ID cuộc thi không hợp lệ.";
  if (status === 403) return MSG005;
  if (status === 404) {
    return "Không tìm thấy cuộc thi hoặc ngoài phạm vi quản lý.";
  }

  return apiMessage || "Không thể tải thống kê cuộc thi. Vui lòng thử lại.";
}

export async function getContestAnalytics(
  contestId: string,
  signal?: AbortSignal,
): Promise<ContestAnalytics> {
  return unwrapAnalyticsData(
    await http.get<AnalyticsEnvelope<ContestAnalytics>>(
      `/api/v1/contests/${encodeURIComponent(contestId)}/analytics`,
      { signal },
    ),
  );
}

export async function generateContestAnalyticsReport(
  contestId: string,
): Promise<ContestAnalytics> {
  return unwrapAnalyticsData(
    await http.post<AnalyticsEnvelope<ContestAnalytics>>(
      `/api/v1/contests/${encodeURIComponent(contestId)}/analytics`,
    ),
  );
}
